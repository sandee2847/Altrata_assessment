import { calculate_days, get_day_name, week_days } from '../constants'

const MonthDay = ({ new_date }) => {
    const boxClass =
        "h-10 w-10 flex items-center justify-center rounded text-white";

    const [date, month, year] = new_date.split("/");
    const first_day = get_day_name(`01/${month}/${year}`);
    const week_index = week_days.indexOf(first_day);


    const totalDays = calculate_days(month, year);
    const getDays = () => {
        const daysArr = [];

        for (let i = 0; i < week_index; i++) {
            daysArr.push(
                <div key={`empty - ${i}`} className="h-7 w-10"></div>
            );
        }

        for (let i = 1; i <= totalDays; i++) {
            daysArr.push(
                <div key={i} className={`${boxClass} ${date == i ? "bg-red-600" : "bg-red-300"}`}>
                    {i}
                </div >
            );
        }
        return daysArr;
    };
    return (
        <div className="grid grid-cols-7 gap-2 w-fit p-2 rounded"> {
            getDays()
        }</div>
    )
}

export default MonthDay