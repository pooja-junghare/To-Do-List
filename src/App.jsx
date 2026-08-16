import { useState } from "react";

function App() {
  let [todolist, setTodolist] = useState([]);

  let saveToDoList = (e) => {
    let toname = e.target.toname.value;

    if (!todolist.includes(toname)) {
      let finalToDoList = [...todolist, toname];
      setTodolist(finalToDoList);
    } else {
      alert("todo name already exist..");
    }

    e.preventDefault();
  };

  let deleteItem = (index) => {
    todolist.splice(index, 1);
    setTodolist([...todolist]);
  };

  let list = todolist.map((value, index) => {
    return (
      <ToDoListItem
        value={value}
        index={index}
        deleteItem={deleteItem}
      />
    );
  });

  return (

    <>

      <div
        className="App"
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #667eea, #764ba2)",
          padding: "50px 20px",
          fontFamily: "Arial",
        }}
      >
        <div
          style={{
            maxWidth: "500px",
            margin: "auto",
            background: "white",
            padding: "35px",
            borderRadius: "20px",
            boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
          }}
        >
          <h1
            style={{
              textAlign: "center",
              color: "#5b21b6",
              marginBottom: "25px",
              fontSize: "32px",
              fontWeight: "bold",
            }}
          >
            📝 TO-DO List
          </h1>

          <form
            onSubmit={saveToDoList}
            style={{
              display: "flex",
              gap: "10px",
              marginBottom: "25px",
            }}
          >
            <input
              style={{
                flex: "1",
                padding: "13px",
                border: "2px solid #ddd",
                borderRadius: "10px",
                outline: "none",
                fontSize: "16px",
              }}
              type="text"
              name="toname"
              placeholder="Enter your task..."
            />

            <button
              style={{
                padding: "13px 20px",
                background: "#6d28d9",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "bold",
              }}
            >
              Add
            </button>
          </form>

          <div>
            <ul
              style={{
                listStyle: "none",
                padding: "0",
                margin: "0",
              }}
            >
              {list}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

function ToDoListItem({ value, index, deleteItem }) {
  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#f5f3ff",
        padding: "14px 16px",
        marginBottom: "10px",
        borderRadius: "10px",
        color: "#333",
        fontSize: "16px",
        fontWeight: "500",
        borderLeft: "5px solid #6d28d9",
      }}
    >
      {value}

      <span
        onClick={() => deleteItem(index)}
        style={{
          color: "#ef4444",
          fontSize: "24px",
          fontWeight: "bold",
          cursor: "pointer",
          paddingLeft: "15px",
        }}
      >
        &times;
      </span>
    </li>
  );
}