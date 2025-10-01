/**
 * 
 * @param {object} props
 * @param {string} props.label - Teks label
 * @param {string} props.id - ID unik untuk input dan label
 * @param {React.InputHTMLAttributes<HTMLInputElement>} [props.atr] - Semua atribut bawaan input
 * @returns 
 */
export function Input({ label, id, ...atr }) {
    return (
        <div className="flex flex-col items-start gap-1">
            <label htmlFor={id} className="text-sm text-neutral-800 font-bold">
                {label}
            </label>
            <input
                id={id}
                {...atr}
                className="border border-gray-300 rounded-lg px-3 py-2 w-full text-sm font-normal"
            />
        </div>
    )
}
