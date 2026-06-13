import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Nav = styled.nav`
  background: #333;
  color: white;
  display: flex;
  justify-content: space-between;
  padding: 1rem 2rem;
  align-items: center;
  position: relative;
`;

const NavLinks = styled.ul`
  list-style: none;
  display: flex;
  margin: 0;
  padding: 0;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);

  li {
    padding: 0 1rem;
    position: relative;
  }
`;

const DropdownMenu = styled.ul`
  list-style: none;
  position: absolute;
  top: 100%;
  left: 0;
  background: #444;
  padding: 0.5rem 0;
  visibility: ${props => (props.isOpen ? 'visible' : 'hidden')};
  opacity: ${props => (props.isOpen ? 1 : 0)};
  transform: translateY(${props => (props.isOpen ? '0' : '-10px')});
  transition: all 0.3s ease-in-out;
  min-width: 200px;
  z-index: 1000;
  border-radius: 0 0 5px 5px;
  box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2);

  li {
    padding: 0.5rem 1rem;
  }

  a {
    color: white;
    text-decoration: none;

    &:hover {
      color: #ddd;
    }
  }
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;

  &:hover {
    color: #ddd;
  }
`;

const NavigationBar = () => {
  const [dropdown, setDropdown] = useState(null);

  const menuItems = {
    Development: ['Web', 'App', 'AI'],
    School: ['Algorithm', 'Data Structure', 'OS'],
  };

  return (
    <Nav>
      <NavLink to="/"><h2>My Blog</h2></NavLink>
      <NavLinks>
        <li><NavLink to="/">Home</NavLink></li>
        <li 
          onMouseEnter={() => setDropdown('Development')} 
          onMouseLeave={() => setDropdown(null)}
        >
          <NavLink to="/development">Development</NavLink>
          <DropdownMenu isOpen={dropdown === 'Development'}>
            {menuItems.Development.map(item => (
              <li key={item}><Link to={`/development/${item.toLowerCase()}`}>{item}</Link></li>
            ))}
          </DropdownMenu>
        </li>
        <li 
          onMouseEnter={() => setDropdown('School')} 
          onMouseLeave={() => setDropdown(null)}
        >
          <NavLink to="/school">School</NavLink>
          <DropdownMenu isOpen={dropdown === 'School'}>
            {menuItems.School.map(item => (
              <li key={item}><Link to={`/school/${item.toLowerCase()}`}>{item}</Link></li>
            ))}
          </DropdownMenu>
        </li>
      </NavLinks>
    </Nav>
  );
};

export default NavigationBar;