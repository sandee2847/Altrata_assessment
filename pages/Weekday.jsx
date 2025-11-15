import { week_days } from '../constants'

const Weekday = () => {
    const box_class =
        "h-10 w-10 flex items-center justify-center font-semibold text-sm";
    return (
        <div className="grid grid-cols-7 gap-2 w-fit p-2 rounded">
            {week_days?.map((item, index) => {
                return (
                    <div key={index} className={`${box_class} bg-gray-400 text-white`}>{item.slice(0, 2)}</div>
                )
            })}

        </div>
    )
}

export default Weekday