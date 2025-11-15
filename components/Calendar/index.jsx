import Weekday from '../../pages/Weekday'
import MonthDay from '../../pages/MonthDay'
import { months } from '../../constants';

const Calendar = ({ new_date }) => {
    const [day, month, year] = new_date.split("/");
    const monthText = `${months[parseInt(month) - 1]} ${year}`;

    return (
        <div className='flex flex-col bg-gray-200'>
            <div className='flex justify-center items-center w-full text-xl font-bold mt-2'>{monthText}</div>
            <Weekday />
            <MonthDay new_date={new_date} />
        </div>
    )
}

export default Calendar