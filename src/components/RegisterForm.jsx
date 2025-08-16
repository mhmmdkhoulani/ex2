import React, { useReducer, useState } from "react";

const initialForm = {
  firstName: "",
  lastName: "",
  userName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

function formReducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return { ...state, [action.field]: action.value };
    default:
      return state;
  }
}

function RegisterForm() {
  const [form, dispatch] = useReducer(formReducer, initialForm);
  const [errors, setErrors] = useState({});

  function handleSubmit(event) {
    event.preventDefault();
    setErrors({});
    let newErrors = {};
    if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    if (!form.userName) {
      newErrors.userName = "Username is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Form submitted successfully:", form);
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="First Name"
          value={form.firstName}
          onChange={(e) =>
            dispatch({
              type: "UPDATE_FIELD",
              field: "firstName",
              value: e.target.value,
            })
          }
        />
        {errors.firstName && (
          <span style={{ color: "red" }}>{errors.firstName}</span>
        )}
        <br />
        <input
          type="text"
          placeholder="Last Name"
          value={form.lastName}
          onChange={(e) =>
            dispatch({
              type: "UPDATE_FIELD",
              field: "lastName",
              value: e.target.value,
            })
          }
        />
        {errors.lastName && (
          <span style={{ color: "red" }}>{errors.lastName}</span>
        )}
        <br />
        <input
          type="text"
          placeholder="Username"
          name="userName"
          value={form.userName}
          onChange={(e) =>
            dispatch({
              type: "UPDATE_FIELD",
              field: "userName",
              value: e.target.value,
            })
          }
          style={{
            borderColor: errors.userName ? "red" : "black",
          }}
        />
        {errors.userName && (
          <span style={{ color: "red" }}>{errors.userName}</span>
        )}
        <br />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            dispatch({
              type: "UPDATE_FIELD",
              field: "email",
              value: e.target.value,
            })
          }
        />
        {errors.email && <span style={{ color: "red" }}>{errors.email}</span>}
        <br />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            dispatch({
              type: "UPDATE_FIELD",
              field: "password",
              value: e.target.value,
            })
          }
        />
        {errors.password && (
          <span style={{ color: "red" }}>{errors.password}</span>
        )}
        <br />
        <input
          type="password"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={(e) =>
            dispatch({
              type: "UPDATE_FIELD",
              field: "confirmPassword",
              value: e.target.value,
            })
          }
        />
        {errors.confirmPassword && (
          <span style={{ color: "red" }}>{errors.confirmPassword}</span>
        )}

        <br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default RegisterForm;
