import { FormPage } from "./pages/FormPage"
function App() {

  return (
    <>
      <div className="h-screen flex justify-center items-center">
        <div className="shadow-md border w-full max-w-lg flex flex-col items-center py-10 rounded-xl gap-5">
          <div className="w-full max-w-xs  flex flex-col gap-7">
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-extrabold text-neutral-800 text-start">Welcome Back</h1>
              <p className="text-lg text-neutral-800 opacity-50 text-start">Welcome back! please enter your details.</p>
            </div>
            <FormPage />
            <p className="text-center text-blue-500 text-md opacity-60 font-semibold cursor-pointer hover:text-blue-800">Forget Password?</p>
          </div>
          <p className="text-sm font-semibold text-neutral-800">Don't have an account ? <span className="text-blue-500 cursor-pointer ml-1">Sing Up for free</span></p>
        </div>
      </div>
    </>
  )
}

export default App
