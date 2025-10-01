import { useState } from "react"
import { Input } from "../components/Input"

export function FormPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [validEmail, setValidEmail] = useState(null)
    const [validPassword, setValidPassword] = useState(null)

    function handleSubmit(e) {
        e.preventDefault()

        if (!email.includes("@") && email.endsWith("gmail.com")) {
            setValidEmail(validEmail(window.alert("Wrong Input email")))
        } 
        if (password.length < 6) {
            setValidPassword(validPassword(window.alert("Required Lenght passowrd is 6")))
        }

        window.alert("login Success")
    }

    return (
        <form 
            onSubmit={handleSubmit} 
            className="w-full flex flex-col gap-7 max-w-md mx-auto"
        >
            <div className="flex flex-col gap-2">
                <Input 
                    label="Email" 
                    id="email" 
                    type="email" 
                    placeholder="Masukan Email Anda"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>

            <div className="flex flex-col gap-2">
                <Input 
                    label="Password" 
                    id="password" 
                    type="password" 
                    placeholder="Masukan Password Anda"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
            </div>

            <button 
                type="submit" 
                className="bg-neutral-800 text-white rounded-lg py-2 text-lg font-semibold"
            >
                Login
            </button>
        </form>
    )
}
