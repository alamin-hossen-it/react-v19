import React, { useActionState } from "react";
import { useFormStatus } from "react-dom";

const formAction = async (preState, formData) => {
  const name = formData.get("name");
  const email = formData.get("email");
  console.log("Name:-", name, "Email:-", email);
  await new Promise((res) => setTimeout(res, 3000));

  return { message: " Login successfully" };
};

const Login = () => {
  const [formState, action] = useActionState(formAction, { message: "" });



  return (
    <div className="min-h-[85vh] flex items-center justify-center mt-2 bg-gray-300">
      <div className="w-full max-w-md bg-white p-6 rounded-2xl mb- shadow-lg">
        <h1 className="text-2xl font-semibold text-center mb-4">
          Welcome to login page
        </h1>
        <div className="w-full border border-black"></div>
        <form action={action}>
          <input
            className="w-full px-4 py-2 mt-4 rounded-md bg-gray-500 text-white placeholder-white outline-none"
            type="text"
            name="name"
            placeholder="Name"
          />
          <input
            className="w-full px-4 py-2 mt-4 rounded-md bg-gray-500 text-white placeholder-white outline-none"
            type="text"
            name="email"
            placeholder="Email"
          />
          <ButtonSubmit />
          {/* Show server-returned message (after action resolves) */}
          {formState?.message && (
            <p className="text-center mt-4 text-green-600">
              {formState.message}
            </p>
          )}
          {/* <button disabled={isPending}>{isPending? "Loading...": "Submit" }</button> */}
        </form>
      </div>
    </div>
  );
};

export default Login;

const ButtonSubmit = () => {
  const { pending } = useFormStatus();
  return (
    <button
      className={`w-full py-2 rounded-md text-white mt-4 font-medium ${
        pending
          ? "bg-blue-700 cursor-not-allowed"
          : "bg-blue-500 hover:bg-blue-600"
      }`}
      disabled={pending}
    >
      {pending ? "Loading..." : "Submit"}
    </button>
  );
};

// // Server action (kept outside the client component)
// // This function is executed as a server action when the form is submitted.
// // It receives the previous state and a FormData object from the submitted form.
// // Here we simulate an async operation (3s) and return a new state object.
// export async function formAction(prevState, formData) {
//   const name = formData.get("name");
//   const email = formData.get("email");

//   // Server-side log (visible in server logs)
//   console.log("[server] received:", { name, email });

//   // simulate async work (e.g., DB call)
//   await new Promise((res) => setTimeout(res, 3000));

//   // return object becomes new formState in useActionState
//   return { message: "Login successfully" };
// }

// "use client";
// import React from "react";
// import { useActionState } from "react"; // bind server action to form
// import { useFormStatus } from "react-dom"; // track form pending status

// // Login component (client component)
// // - useActionState binds the server action to the form and holds the remote state.
// // - `action` is passed to <form action={action}> so React invokes the server action on submit.
// const Login = () => {
//   // formState: current state returned by last action result (initial { message: "" })
//   // action: function to use as form action (binds to `formAction`)
//   const [formState, action] = useActionState(formAction, { message: "" });

//   // Client-side onSubmit: we log form values to the browser console.
//   // We do NOT call e.preventDefault() so the form still submits to the action.
//   const handleClientSubmit = (e) => {
//     // e.target is the form element
//     const fd = new FormData(e.target);
//     const name = fd.get("name");
//     const email = fd.get("email");

//     // Browser console log (visible in the developer console)
//     console.log("[client] submitting:", { name, email });

//     // Let the form continue so the server action runs (do not preventDefault)
//   };

//   // Optional: inspect formState in client console (will update after action resolves)
//   console.log("formState (client):", formState);

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-300">
//       <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg">
//         <h1 className="text-2xl font-semibold text-center mb-4">
//           Welcome to login page
//         </h1>

//         {/* Bind server action to the form and add client onSubmit to log values */}
//         <form action={action} onSubmit={handleClientSubmit} className="space-y-4">
//           <input
//             name="name"
//             type="text"
//             placeholder="Name"
//             className="w-full px-4 py-2 rounded-md bg-gray-500 text-white placeholder-white outline-none"
//           />

//           <input
//             name="email"
//             type="email"
//             placeholder="Email"
//             className="w-full px-4 py-2 rounded-md bg-gray-500 text-white placeholder-white outline-none"
//           />

//           {/* ButtonSubmit uses useFormStatus() to know pending status */}
//           <ButtonSubmit />

//           {/* Show server-returned message (after action resolves) */}
//           {formState?.message && (
//             <p className="text-center mt-3 text-green-600">{formState.message}</p>
//           )}
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;

// // ButtonSubmit component
// // - reads `pending` from useFormStatus() which gives live status of the current form.
// // - while pending is true, button is disabled and shows "Loading..."
// const ButtonSubmit = () => {
//   const { pending } = useFormStatus();

//   return (
//     <button
//       type="submit"
//       disabled={pending}
//       className={`w-full py-2 rounded-md text-white font-medium ${
//         pending ? "bg-blue-700 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600"
//       }`}
//     >
//       {pending ? "Loading..." : "Submit"}
//     </button>
//   );
// };
