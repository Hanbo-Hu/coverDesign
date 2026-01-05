import React, { useState, useEffect, useLayoutEffect } from 'react';
// import { List, Drawer, Tag, Spin } from 'antd';
import { List, SideSheet as Drawer, Tabs } from '@douyinfe/semi-ui';
import CodeDiffView from './components/CodeDiffView';
import MetricsPanel from './components/MetricsPanel';
import CaseGenerationView from './components/CaseGenerationView';
import FunctionRecallView from './components/FunctionRecallView';
import { MRGenerationData, DiffResult, VcMap, Indicator, DiffFile, ComponentBizInfo, CallChainItem } from './models/MR';
// import './SceneTreePage.css';
import { BASE_HOST, CaseAIBaseResponse, CoverageData, getCommitStatus, getCoverageData, getMRCaseInfo, getMRInfo, getMRMeasureInfo, getMRTaskDetail, useAPI } from './request';
import { CaseAIBaseUrl } from '@/frontendApis/requests';
import { MyLoading } from '@/pages/CaseManageXG/base/common/base/defaultLoading';
import RequirementDetails from '../components/Detail';
import IssuesTable from './components/IssuesTable';
import { CommitStatusType, MRCaseInfo, MRGenerationTab, MRInfoModel, MRTaskCaseResultModel, MRTaskDetailModel, MRTaskIssue, MRTaskModel, TestCaseCombined, TestMetricsPanelType } from './types';
import { DiffDataType } from './models/context';
import MRInfoCard from './components/MRInfoCard';
import { updateUrlSearch } from '@/utils/utils';
import TestMetricsPanel from './components/TestMetricsPanel';
import IssueListView from './components/IssueListView';
import CoverageMetrics from './components/CoverageMetrics';
export interface IssuesWithCase {
  issueList: MRTaskIssue[];
  currentTaskCase: MRTaskCaseResultModel;
}

const MRGeneration: React.FC<{ mr_id: string }> = ({ mr_id }) => {
  const [activeCallChain, setActiveCallChain] = useState<any>(null);
  const [showCallChainDetail, setShowCallChainDetail] = useState<boolean>(false);
  const [diffFiles, setDiffFiles] = useState<DiffFile[]>([]);
  const [indicators, setIndicators] = useState<Indicator | null>(null);
  const [selectedView, setSelectedView] = useState<string>('case_generation');
  const [vcMap, setVcMap] = useState<VcMap | null>(null);
  const [functionRecallData, setFunctionRecallData] = useState<any>(null);
  const [diffResult, setDiffResult] = useState<DiffDataType | null>(null);
  // const [diffResult, setDiffResult] = useState<DiffResult | null>(null);
  const [componentBizMap, setComponentBizMap] = useState<any>(null);
  const [taskData, setTaskData] = useState<MRTaskModel>();
  const [issuesWithCase, setIssuesWithCase] = useState<IssuesWithCase>();
  const [activeKey, setActiveKey] = useState<MRGenerationTab>(MRGenerationTab.CaseList);
  const [coverageData, setCoverageData] = useState<CoverageData | null>(null); // 覆盖率数据状态
  const [mrInfo, setMrInfo] = useState<MRInfoModel | null>(null);
  const [commitId, setCommitId] = useState<string>(''); // 提交信息
  const [caseInfo, setCaseInfo] = useState<MRCaseInfo>();
  const [finishCommitId, setFinishCommitId] = useState<string>('');
  const [metrics, setMetrics] = useState<TestMetricsPanelType>({
    code_coverage: undefined,
    issue_cnt: 0,
    scene_coverage: undefined
  });
  const [currentCommitStatus, setCurrentCommitStatus] = useState<{ [key in CommitStatusType]?: string }>({});
  const [mrTaskDetail, setMrTaskDetail] = useState<MRTaskDetailModel[]>([]);
  const [currentCaseCodeDiff, setCurrentCaseCodeDiff] = useState<MRTaskDetailModel | null>(null);
  const getUrlCommitId = () => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('commit') || '';
  };

  const api_res = useAPI<CaseAIBaseResponse<MRGenerationData>>(`${CaseAIBaseUrl}/api/v2/code/mr/case_generation?mr_id=${mr_id}&force=0`);
  const taskApi_res = useAPI<CaseAIBaseResponse<MRTaskModel>>(`${CaseAIBaseUrl}/api/mr/${mr_id}/task`);
  // const newApi_res = useAPI<CaseAIBaseResponse<DiffDataType>>(`${CaseAIBaseUrl}/api/v2/code/mr/${mr_id}?context=1`);
  const getNewApiUrl = () => {
    const baseUrl = `${CaseAIBaseUrl}/api/v2/code/mr/${mr_id}?context=1`;
    const currentCommitId = getUrlCommitId();
    return currentCommitId ? `${baseUrl}&commit_id=${currentCommitId}` : baseUrl;
  };
  const [newApiUrl, setNewApiUrl] = useState<string>(getNewApiUrl());

  useEffect(() => {
    const handlePopState = () => {
      setNewApiUrl(getNewApiUrl());
    };

    // 浏览器前进后退
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('urlchange', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('urlchange', handlePopState);
    };
  }, []);
  const newApi_res = useAPI<CaseAIBaseResponse<DiffDataType>>(newApiUrl);

  const tabsList = [
    {
      tab: '变更代码',
      itemKey: MRGenerationTab.CodeDiff
    },
    {
      tab: '测试用例',
      itemKey: MRGenerationTab.CaseList
    },
    {
      tab: '缺陷列表',
      itemKey: MRGenerationTab.IssueList
    }
  ];
  const getDefaultActiveKey = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const tabParam = urlParams.get('tab');
    switch (tabParam) {
      case 'case_list':
        return MRGenerationTab.CaseList;
      case 'code_diff':
        return MRGenerationTab.CodeDiff;
      case 'issue_list':
        return MRGenerationTab.IssueList;
      default:
        return MRGenerationTab.CaseList;
    }
  };

  useEffect(() => {
    setActiveKey(getDefaultActiveKey());
  }, []);

  useEffect(() => {
    const data = newApi_res?.data?.data;
    if (!data) {
      return;
    }
    // setDiffFiles(data.commit_change.diff_files || []);
    setDiffResult(data);
    updateUrlSearch('commit', finishCommitId || data?.commit_id || '');
    setCommitId(data?.commit_id || '');
  }, [newApi_res?.data?.data, finishCommitId]);
  // 获取覆盖率数据
  useEffect(() => {
    const fetchData = async () => {
      if (mr_id) {
        try {
          // 使用 Promise.all 并行执行所有请求
          const [caseInfo, coverageData, [mrInfo, commitStatus], metrics, mrTaskDetail] = await Promise.all([
            getMRCaseInfo(mr_id, commitId || getUrlCommitId()),
            getCoverageData(mr_id, commitId || getUrlCommitId()),
            Promise.all([getMRInfo(mr_id), getCommitStatus(mr_id)]),
            getMRMeasureInfo(mr_id, commitId || getUrlCommitId()),
            getMRTaskDetail(mr_id, commitId || getUrlCommitId())
          ]);

          // 处理 caseInfo 数据
          const concatenateTaskCaseLists = (taskCaseList: any) => {
            if (!taskCaseList) {
              return [];
            }
            const { core_scene = [], new_feature = [], spider_risk = [], regression = [] } = taskCaseList;
            return [...core_scene, ...new_feature, ...spider_risk, ...regression];
          };

          // 设置 coverageData
          setCoverageData(coverageData);

          // 处理 mrInfo 和 commitStatus
          setFinishCommitId(commitStatus?.commit_id || '');
          const commitStatusMap = commitStatus?.commit_status_map || {};
          const commitList = mrInfo.commit_list.map(item => ({
            ...item,
            commit_status: commitStatusMap[item.commit_id]
          }));
          const currentCommitStatus = commitStatus?.commit_status_map?.[commitStatus?.commit_id || getUrlCommitId()] || '';
          setCurrentCommitStatus(currentCommitStatus);
          setCaseInfo({
            ...caseInfo,
            task_case_list: concatenateTaskCaseLists(caseInfo?.task_case_list || {}),
            currentCommitStatus
          });
          setMrInfo({
            ...mrInfo,
            commit_list: commitList
          });

          // 设置 metrics
          setMetrics(metrics);

          // 设置 mrTaskDetail
          if (mrTaskDetail?.length) {
            setMrTaskDetail(mrTaskDetail);
          } else {
            setMrTaskDetail([]);
          }
        } catch (error) {
          console.error('Failed to fetch data:', error);
        }
      }
    };

    fetchData();
  }, [mr_id]);

  useEffect(() => {
    const taskData = taskApi_res?.data?.data;
    if (taskData) {
      setTaskData(taskData);
      const allIssuesWithCase = taskData?.case_result?.flatMap(item => item.issues || []);
      setIssuesWithCase({
        issueList: allIssuesWithCase || [],
        currentTaskCase: taskData?.case_result?.[0]
      });
    }
  }, [taskApi_res?.data?.data]);

  if (newApi_res.loading || taskApi_res.loading) {
    return <MyLoading />;
  }

  // if (!newApi_res.data || !taskApi_res.data) {
  //   return null;
  // }
  const handleCallChainClick = (chain: any) => {
    setActiveCallChain(chain);
    setShowCallChainDetail(true);
  };

  const handleIssueClick = (caseData: MRTaskCaseResultModel, type?: string) => {
    if (type === 'toDiff') {
      setActiveKey(MRGenerationTab.CodeDiff);
      setCurrentCaseCodeDiff(caseData);
      const url = new URL(window.location.href);
      url.searchParams.delete('case_type');
      window.history.pushState({ path: url.href }, '', url.href);
      return;
    }
    setActiveKey(MRGenerationTab.IssueList);
    // setSelectedView('function_recall');
    setIssuesWithCase(
      prev =>
        ({
          ...prev,
          currentTaskCase: caseData
        } as IssuesWithCase)
    );
  };

  const updateUrlTab = (tab: MRGenerationTab) => {
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set('tab', tab);
    const newUrl = `${window.location.pathname}?${urlParams.toString()}`;
    window.history.replaceState({}, '', newUrl);
    setActiveKey(tab);
  };

  return (
    <div style={{ height: '100vh' }}>
      <MRInfoCard mrInfo={mrInfo} commitId={commitId} />
      {/* <TestMetricsPanel metrics={metrics} /> */}
      <CoverageMetrics testCaseMap={caseInfo} metrics={metrics} coverageData={coverageData} codeContext={diffResult} />

      <Tabs tabList={tabsList} type="card" activeKey={activeKey} onChange={key => updateUrlTab(key)} />
      {/* {indicators && <MetricsPanel indicators={indicators} onSelectView={setSelectedView} selectedView={selectedView} />} */}
      {activeKey === MRGenerationTab.CodeDiff && (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'auto' }}>
          {newApi_res.error ? (
            <div>{newApi_res.error.message}</div>
          ) : (
            <CodeDiffView
              diffResult={diffResult}
              diffData={diffResult}
              caseInfo={caseInfo}
              vcMap={vcMap}
              componentBizMap={componentBizMap}
              onCallChainClick={handleCallChainClick}
              coverageData={coverageData}
              currentCaseCodeDiff={currentCaseCodeDiff}
              mrTaskDetail={mrTaskDetail}
              // indicators={indicators}
            />
          )}
        </div>
      )}
      {activeKey === MRGenerationTab.CaseList && (
        <div style={{ display: 'flex', flexDirection: 'column', height: '93%', overflow: 'hidden' }}>
          <div style={{ flex: 1, display: 'flex', overflow: 'auto', height: '100%' }}>
            {/* {selectedView === 'case_generation' && <CaseGenerationView vcMap={vcMap} />} */}
            {selectedView === 'case_generation' && <RequirementDetails taskData={taskData} onClickIssue={handleIssueClick} currentCommitStatus={currentCommitStatus} mrTaskDetail={mrTaskDetail} />}
            {/* {selectedView === 'code_coverage' && <CodeDiffView diffResult={diffResult} vcMap={vcMap} componentBizMap={componentBizMap} onCallChainClick={handleCallChainClick} indicators={indicators} />} */}
            {/* {selectedView === 'function_recall' && <FunctionRecallView data={functionRecallData} />} */}
            {/* {selectedView === 'function_recall' && (taskApi_res.error ? <div>{taskApi_res.error.message}</div> : <IssuesTable issuesWithCase={issuesWithCase} />)} */}
          </div>
        </div>
      )}
      {activeKey === MRGenerationTab.IssueList && <IssueListView mrTaskDetail={mrTaskDetail} />}
      <Drawer title="调用链详情" placement="right" onClose={() => setShowCallChainDetail(false)} visible={showCallChainDetail} width={500}>
        {activeCallChain && <List dataSource={activeCallChain} renderItem={(item: any) => <List.Item>{item}</List.Item>} />}
      </Drawer>
    </div>
  );
};

export default MRGeneration;
