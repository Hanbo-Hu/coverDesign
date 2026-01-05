import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{
      width: '100%',
      backgroundColor: '#252526',
      padding: '0 20px',
      borderBottom: '1px solid #3e3e42'
    }}>
      <ul style={{
        listStyle: 'none',
        margin: 0,
        padding: 0,
        display: 'flex',
        alignItems: 'center',
        height: '60px'
      }}>
        <li style={{ marginRight: '10px' }}>
          <NavLink 
            to="/" 
            end
            style={({ isActive }) => ({
              padding: '10px 20px',
              color: isActive ? '#ffffff' : '#cccccc',
              textDecoration: 'none',
              backgroundColor: isActive ? '#3e3e42' : 'transparent',
              borderRadius: '4px 4px 0 0',
              fontWeight: isActive ? 'bold' : 'normal',
              display: 'block',
              transition: 'all 0.2s ease'
            })}
          >
            首页
          </NavLink>
        </li>
        <li style={{ marginRight: '10px' }}>
          <NavLink 
            to="/editor"
            style={({ isActive }) => ({
              padding: '10px 20px',
              color: isActive ? '#ffffff' : '#cccccc',
              textDecoration: 'none',
              backgroundColor: isActive ? '#3e3e42' : 'transparent',
              borderRadius: '4px 4px 0 0',
              fontWeight: isActive ? 'bold' : 'normal',
              display: 'block',
              transition: 'all 0.2s ease'
            })}
          >
            编辑器(@monaco-editor/react)
          </NavLink>
        </li>
        <li style={{ marginRight: '10px' }}>
          <NavLink 
            to="/react-editor"
            style={({ isActive }) => ({
              padding: '10px 20px',
              color: isActive ? '#ffffff' : '#cccccc',
              textDecoration: 'none',
              backgroundColor: isActive ? '#3e3e42' : 'transparent',
              borderRadius: '4px 4px 0 0',
              fontWeight: isActive ? 'bold' : 'normal',
              display: 'block',
              transition: 'all 0.2s ease'
            })}
          >
            编辑器(react-monaco-editor)
          </NavLink>
        </li>
        <li style={{ marginRight: '10px' }}>
          <NavLink 
            to="/react-editor-diff"
            style={({ isActive }) => ({
              padding: '10px 20px',
              color: isActive ? '#ffffff' : '#cccccc',
              textDecoration: 'none',
              backgroundColor: isActive ? '#3e3e42' : 'transparent',
              borderRadius: '4px 4px 0 0',
              fontWeight: isActive ? 'bold' : 'normal',
              display: 'block',
              transition: 'all 0.2s ease'
            })}
          >
            编辑器(react-monaco-editor-diff)
          </NavLink>
        </li>
        <li style={{ marginRight: '10px' }}>
          <NavLink 
            to="/diff"
            style={({ isActive }) => ({
              padding: '10px 20px',
              color: isActive ? '#ffffff' : '#cccccc',
              textDecoration: 'none',
              backgroundColor: isActive ? '#3e3e42' : 'transparent',
              borderRadius: '4px 4px 0 0',
              fontWeight: isActive ? 'bold' : 'normal',
              display: 'block',
              transition: 'all 0.2s ease'
            })}
          >
            代码差异比较
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/about"
            style={({ isActive }) => ({
              padding: '10px 20px',
              color: isActive ? '#ffffff' : '#cccccc',
              textDecoration: 'none',
              backgroundColor: isActive ? '#3e3e42' : 'transparent',
              borderRadius: '4px 4px 0 0',
              fontWeight: isActive ? 'bold' : 'normal',
              display: 'block',
              transition: 'all 0.2s ease'
            })}
          >
            关于
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;