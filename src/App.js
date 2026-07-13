import React, { useState } from "react";

function App() {

  // LOGIN PAGE SWITCH
  const [showLogin, setShowLogin] = useState(true);

  // LOGIN STATUS
  const [loggedIn, setLoggedIn] = useState(false);

  // USER TYPE
  const [userType, setUserType] = useState("");

  // DARK MODE
  const [darkMode, setDarkMode] = useState(false);

  // USERS
  const [users, setUsers] = useState([]);

  // REGISTER DATA
  const [registerData, setRegisterData] = useState({
    username: "",
    password: "",
  });

  // LOGIN DATA
  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  // CURRENT USER
  const [currentUser, setCurrentUser] = useState(null);

  // SEARCH
  const [searchTerm, setSearchTerm] = useState("");

  // CATEGORY
  const [selectedCategory, setSelectedCategory] = useState("All");

  // CART
  const [cart, setCart] = useState([]);

  // TABLE NUMBER
  const [tableNumber, setTableNumber] = useState("");

  // ORDERS
  const [orders, setOrders] = useState([]);

  // FOOD ITEMS
  const foodItems = [

    {
      id: 1,
      name: "Chicken Burger",
      price: 120,
      category: "Fast Food",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop",
    },

    {
      id: 2,
      name: "Cheese Pizza",
      price: 250,
      category: "Fast Food",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop",
    },

    {
      id: 3,
      name: "Hyderabadi Biryani",
      price: 180,
      category: "Main Course",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/5/5a/%22Hyderabadi_Dum_Biryani%22.jpg",
    },

    {
      id: 4,
      name: "White Sauce Pasta",
      price: 190,
      category: "Main Course",
      image:
        "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=600&auto=format&fit=crop",
    },

    {
      id: 5,
      name: "French Fries",
      price: 100,
      category: "Snacks",
      image:
        "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=600&auto=format&fit=crop",
    },

    {
      id: 6,
      name: "Chocolate Ice Cream",
      price: 80,
      category: "Desserts",
      image:
        "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=600&auto=format&fit=crop",
    },

    {
      id: 7,
      name: "Chicken Shawarma",
      price: 140,
      category: "Fast Food",
      image:
        "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=600&auto=format&fit=crop",
    },

    {
      id: 8,
      name: "Fried Chicken",
      price: 220,
      category: "Fast Food",
      image:
        "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?q=80&w=600&auto=format&fit=crop",
    },

    {
      id: 9,
      name: "Momos",
      price: 110,
      category: "Snacks",
      image:
        "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600&auto=format&fit=crop",
    },

    {
      id: 10,
      name: "Paneer Tikka",
      price: 160,
      category: "Main Course",
      image:
        "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=600&auto=format&fit=crop",
    },

    {
      id: 11,
      name: "Falooda",
      price: 130,
      category: "Desserts",
      image:
        "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?q=80&w=600&auto=format&fit=crop",
    },

    {
      id: 12,
      name: "Sandwich",
      price: 90,
      category: "Snacks",
      image:
        "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=600&auto=format&fit=crop",
    },

  ];

  // FILTER FOOD
  const filteredFoodItems = foodItems.filter((item) => {

    const matchesSearch =
      item.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // REGISTER
  const registerUser = () => {

    if (
      registerData.username === "" ||
      registerData.password === ""
    ) {
      alert("Fill all fields");
      return;
    }

    const existingUser = users.find(
      (u) =>
        u.username === registerData.username
    );

    if (existingUser) {
      alert("Username already exists");
      return;
    }

    setUsers([...users, registerData]);

    alert("Registration Successful");

    setRegisterData({
      username: "",
      password: "",
    });

    setShowLogin(true);
  };

  // USER LOGIN
  const loginUser = () => {

    const foundUser = users.find(
      (u) =>
        u.username === loginData.username &&
        u.password === loginData.password
    );

    if (foundUser) {

      setCurrentUser(foundUser);

      setLoggedIn(true);

      setUserType("user");

    } else {

      alert("Invalid Username or Password");

    }
  };

  // ADMIN LOGIN
  const adminLogin = () => {

    const username =
      document.getElementById("adminUser").value;

    const password =
      document.getElementById("adminPass").value;

    if (
      username === "Boomish" &&
      password === "Vs@+2005"
    ) {

      setLoggedIn(true);

      setUserType("admin");

    } else {

      alert("Invalid Admin Credentials");

    }
  };

  // ADD TO CART
  const addToCart = (item) => {

    setCart([...cart, item]);
  };

  // REMOVE FROM CART
  const removeFromCart = (index) => {

    const updatedCart = [...cart];

    updatedCart.splice(index, 1);

    setCart(updatedCart);
  };

  // PLACE ORDER
  const placeOrder = () => {

    if (cart.length === 0) {

      alert("Cart Empty");

      return;
    }

    if (tableNumber === "") {

      alert("Please Select Table Number");

      return;
    }

    const total = cart.reduce(
      (sum, item) => sum + item.price,
      0
    );

    const orderTime =
      new Date().toLocaleString();

    const newOrder = {

      id: orders.length + 1,

      items: cart,

      total: total,

      tableNumber: tableNumber,

      orderTime: orderTime,

      status: "Pending",
    };

    setOrders([...orders, newOrder]);

    const orderedItems = cart
      .map(
        (item) =>
          `${item.name} - ₹${item.price}`
      )
      .join("\n");

    alert(
`✅ Order Placed Successfully

🍽 Table Number: ${tableNumber}

🕒 Order Time:
${orderTime}

📦 Ordered Items:
${orderedItems}

💰 Total Amount: ₹${total}`
    );

    setCart([]);

    setTableNumber("");
  };

  // UPDATE STATUS
  const updateStatus = (id, status) => {

    const updatedOrders = orders.map((order) =>
      order.id === id
        ? { ...order, status }
        : order
    );

    setOrders(updatedOrders);
  };

  // LOGOUT
  const logout = () => {

    setLoggedIn(false);

    setUserType("");

    setCart([]);
  };

  // LOGIN PAGE
  if (!loggedIn) {

    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#f2f2f2",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: "Arial",
        }}
      >

        <div
          style={{
            width: "420px",
            background: "white",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 0 15px rgba(0,0,0,0.3)",
          }}
        >

          <div
            style={{
              background: "#7b1fa2",
              color: "white",
              padding: "25px",
              textAlign: "center",
            }}
          >
            <h1>🍔 Food Portal</h1>
          </div>

          <div style={{ padding: "30px" }}>

            {showLogin ? (
              <>
                <h2>User Login</h2>

                <input
                  type="text"
                  placeholder="Enter Username"
                  value={loginData.username}
                  onChange={(e) =>
                    setLoginData({
                      ...loginData,
                      username: e.target.value,
                    })
                  }
                  style={{
                    width: "100%",
                    padding: "15px",
                    marginBottom: "15px",
                  }}
                />

                <input
                  type="password"
                  placeholder="Enter Password"
                  value={loginData.password}
                  onChange={(e) =>
                    setLoginData({
                      ...loginData,
                      password: e.target.value,
                    })
                  }
                  style={{
                    width: "100%",
                    padding: "15px",
                    marginBottom: "15px",
                  }}
                />

                <button
                  onClick={loginUser}
                  style={{
                    width: "100%",
                    padding: "15px",
                    background: "#4285f4",
                    color: "white",
                    border: "none",
                  }}
                >
                  Login
                </button>

                <p
                  onClick={() =>
                    setShowLogin(false)
                  }
                  style={{
                    marginTop: "20px",
                    color: "blue",
                    cursor: "pointer",
                  }}
                >
                  New User? Register
                </p>

              </>
            ) : (
              <>
                <h2>User Register</h2>

                <input
                  type="text"
                  placeholder="Create Username"
                  value={registerData.username}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      username: e.target.value,
                    })
                  }
                  style={{
                    width: "100%",
                    padding: "15px",
                    marginBottom: "15px",
                  }}
                />

                <input
                  type="password"
                  placeholder="Create Password"
                  value={registerData.password}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      password: e.target.value,
                    })
                  }
                  style={{
                    width: "100%",
                    padding: "15px",
                    marginBottom: "15px",
                  }}
                />

                <button
                  onClick={registerUser}
                  style={{
                    width: "100%",
                    padding: "15px",
                    background: "#27ae60",
                    color: "white",
                    border: "none",
                  }}
                >
                  Register
                </button>

                <p
                  onClick={() =>
                    setShowLogin(true)
                  }
                  style={{
                    marginTop: "20px",
                    color: "blue",
                    cursor: "pointer",
                  }}
                >
                  Already Have Account? Login
                </p>

              </>
            )}

            <hr />

            <h2>Admin Login</h2>

            <input
              type="text"
              placeholder="Admin Username"
              id="adminUser"
              style={{
                width: "100%",
                padding: "15px",
                marginBottom: "15px",
              }}
            />

            <input
              type="password"
              placeholder="Admin Password"
              id="adminPass"
              style={{
                width: "100%",
                padding: "15px",
                marginBottom: "15px",
              }}
            />

            <button
              onClick={adminLogin}
              style={{
                width: "100%",
                padding: "15px",
                background: "#111827",
                color: "white",
                border: "none",
              }}
            >
              Admin Login
            </button>

          </div>
        </div>
      </div>
    );
  }
    // MAIN PAGE
  return (
    <div
      style={{
        minHeight: "100vh",
        background: darkMode ? "#121212" : "#f4f4f4",
        color: darkMode ? "white" : "black",
        fontFamily: "Arial",
      }}
    >

      {/* NAVBAR */}

      <div
        style={{
          background: darkMode ? "#1f1f1f" : "#ff5722",
          color: "white",
          padding: "20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >

        <h1>🍔 Boomish FoodExpress</h1>

        <div
          style={{
            display: "flex",
            gap: "15px",
            alignItems: "center",
          }}
        >

          <h3>
            {userType === "admin"
              ? "👨‍💼 Admin"
              : `👤 ${currentUser?.username}`}
          </h3>

          <button
            onClick={() =>
              setDarkMode(!darkMode)
            }
            style={{
              padding: "10px",
              border: "none",
              cursor: "pointer",
            }}
          >
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>

          <button
            onClick={logout}
            style={{
              padding: "10px",
              border: "none",
              background: "red",
              color: "white",
              cursor: "pointer",
            }}
          >
            Logout
          </button>

        </div>
      </div>

      {/* USER PANEL */}

      {userType === "user" && (
        <div style={{ padding: "20px" }}>

          {/* SEARCH */}

          <input
            type="text"
            placeholder="Search Food..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
            style={{
              width: "100%",
              padding: "15px",
              marginBottom: "20px",
              borderRadius: "8px",
            }}
          />

          {/* CATEGORY */}

          <select
            value={selectedCategory}
            onChange={(e) =>
              setSelectedCategory(e.target.value)
            }
            style={{
              width: "100%",
              padding: "15px",
              marginBottom: "20px",
              borderRadius: "8px",
            }}
          >

            <option value="All">
              All Categories
            </option>

            <option value="Fast Food">
              Fast Food
            </option>

            <option value="Main Course">
              Main Course
            </option>

            <option value="Snacks">
              Snacks
            </option>

            <option value="Desserts">
              Desserts
            </option>

          </select>

          {/* FOOD ITEMS */}

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(250px,1fr))",
              gap: "20px",
            }}
          >

            {filteredFoodItems.map((item) => (

              <div
                key={item.id}
                style={{
                  background: darkMode
                    ? "#1f1f1f"
                    : "white",
                  padding: "15px",
                  borderRadius: "10px",
                  boxShadow:
                    "0 0 10px rgba(0,0,0,0.2)",
                }}
              >

                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "10px",
                  }}
                />

                <h2>{item.name}</h2>

                <p>{item.category}</p>

                <h3>₹{item.price}</h3>

                <button
                  onClick={() =>
                    addToCart(item)
                  }
                  style={{
                    width: "100%",
                    padding: "10px",
                    background: "#27ae60",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                    borderRadius: "5px",
                  }}
                >
                  Add To Cart
                </button>

              </div>

            ))}

          </div>

          {/* CART */}

          <div
            style={{
              marginTop: "40px",
              background: darkMode
                ? "#1f1f1f"
                : "white",
              padding: "20px",
              borderRadius: "10px",
            }}
          >

            <h1>🛒 Cart</h1>

            {/* TABLE NUMBER */}

            <select
              value={tableNumber}
              onChange={(e) =>
                setTableNumber(e.target.value)
              }
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "20px",
                borderRadius: "8px",
              }}
            >

              <option value="">
                Select Table Number
              </option>

              <option value="1">
                Table 1
              </option>

              <option value="2">
                Table 2
              </option>

              <option value="3">
                Table 3
              </option>

              <option value="4">
                Table 4
              </option>

              <option value="5">
                Table 5
              </option>

              <option value="6">
                Table 6
              </option>

              <option value="7">
                Table 7
              </option>

              <option value="8">
                Table 8
              </option>

              <option value="9">
                Table 9
              </option>

              <option value="10">
                Table 10
              </option>

            </select>

            {cart.length === 0 ? (
              <p>No Items Added</p>
            ) : (
              <>
                {cart.map((item, index) => (

                  <div
                    key={index}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "10px",
                    }}
                  >

                    <p>
                      {item.name} - ₹{item.price}
                    </p>

                    <button
                      onClick={() =>
                        removeFromCart(index)
                      }
                      style={{
                        background: "red",
                        color: "white",
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      Remove
                    </button>

                  </div>

                ))}

                <h2>
                  Total: ₹
                  {cart.reduce(
                    (sum, item) =>
                      sum + item.price,
                    0
                  )}
                </h2>

                <button
                  onClick={placeOrder}
                  style={{
                    width: "100%",
                    padding: "15px",
                    background: "#ff5722",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  Place Order
                </button>

              </>
            )}

          </div>

          {/* USER ORDERS */}

          <div style={{ marginTop: "40px" }}>

            <h1>📦 My Orders</h1>

            {orders.map((order) => (

              <div
                key={order.id}
                style={{
                  background: darkMode
                    ? "#1f1f1f"
                    : "white",
                  padding: "20px",
                  borderRadius: "10px",
                  marginTop: "20px",
                }}
              >

                <h2>Order #{order.id}</h2>

                <p>
                  🍽 Table No :
                  {order.tableNumber}
                </p>

                <p>
                  🕒 Ordered Time :
                  {order.orderTime}
                </p>

                <p>
                  Status :
                  {order.status}
                </p>

                <p>
                  Total :
                  ₹{order.total}
                </p>

              </div>

            ))}

          </div>

        </div>
      )}

      {/* ADMIN PANEL */}

      {userType === "admin" && (

        <div style={{ padding: "20px" }}>

          <h1>👨‍💼 Admin Dashboard</h1>

          <h2>
            Total Revenue : ₹
            {orders.reduce(
              (sum, order) =>
                sum + order.total,
              0
            )}
          </h2>

          {orders.map((order) => (

            <div
              key={order.id}
              style={{
                background: darkMode
                  ? "#1f1f1f"
                  : "white",
                padding: "20px",
                marginTop: "20px",
                borderRadius: "10px",
              }}
            >

              <h2>Order #{order.id}</h2>

              <p>
                🍽 Table No :
                {order.tableNumber}
              </p>

              <p>
                🕒 Ordered Time :
                {order.orderTime}
              </p>

              <p>
                Status :
                {order.status}
              </p>

              <p>
                Total :
                ₹{order.total}
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  marginTop: "15px",
                }}
              >

                <button
                  onClick={() =>
                    updateStatus(
                      order.id,
                      "Preparing"
                    )
                  }
                >
                  Preparing
                </button>

                <button
                  onClick={() =>
                    updateStatus(
                      order.id,
                      "Ready"
                    )
                  }
                >
                  Ready
                </button>

                <button
                  onClick={() =>
                    updateStatus(
                      order.id,
                      "Delivered"
                    )
                  }
                >
                  Delivered
                </button>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default App;