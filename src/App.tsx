const App = () => {
  const sendLoginRequest = () => {
    fetch("http://localhost:8080/login", {
      method: "get",
      credentials: "include",
    });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>React OAuth Login</h1>
      <button onClick={sendLoginRequest}>Login</button>
    </div>
  );
};

export default App;
