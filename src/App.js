import React, { useState } from 'react';
import './App.css';
import { Fruits } from './data';

const List = ({ fruits, checkedItems, setCheckedItems }) => {

  const handleChecked = (isChecked, fruitsNode) => {
    setCheckedItems((prev) => {
      let newState = { ...prev, [fruitsNode.id]: isChecked };

      const updateChildren = (node) => {
        if (node.children) {
          node.children.forEach((child) => {
            newState[child.id] = isChecked;
            child.children && updateChildren(child);
          });
        }
      };
      updateChildren(fruitsNode);

      const updateParents = (node) => {
        if (!node?.children) return newState[node.id] || false;
        const allChildrenChecked = node.children.every((child) => {
          return updateParents(child);
        });
        newState[node.id] = allChildrenChecked;
        return allChildrenChecked;
      };

      const findAndUpdateParents = (searchNode, parentNode = null) => {
        if (searchNode.id === fruitsNode.id) {
          return true;
        }
        if (searchNode.children) {
          for (let child of searchNode.children) {
            if (findAndUpdateParents(child, searchNode)) {
              updateParents(searchNode);
              return true;
            }
          }
        }
        return false;
      };

      Fruits.forEach((fruit) => {
        findAndUpdateParents(fruit);
      });
      return newState;
    });
  };

  return (
    <div className="container">
      {fruits.map((fruit) => (
        <div key={fruit.id} className="item">
          <input
            type="checkbox"
            id={fruit.id}
            name={fruit.name}
            checked={checkedItems[fruit.id] || false}
            onChange={(e) => handleChecked(e.target.checked, fruit)}
          />
          <label htmlFor={fruit.id}>{fruit.name}</label>
          {fruit.children && (
            <List
              fruits={fruit.children}
              checkedItems={checkedItems}
              setCheckedItems={setCheckedItems}
            />
          )}
        </div>
      ))}
    </div>
  );
};

function App() {
  const [fruitsList] = useState(Fruits);
  const [checkedItems, setCheckedItems] = useState({});
  return (
    <>
      <div className="App">
        <h1>Binary Checkbox</h1>
      </div>
      <List
        fruits={fruitsList}
        checkedItems={checkedItems}
        setCheckedItems={setCheckedItems}
      />
    </>
  );
}

export default App;
