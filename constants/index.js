export const week_days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

export const calculate_days = (month, year) => {
    return new Date(year, month, 0).getDate()
}

export const get_day_name = (date) => {
    const [day, month, year] = date.split("/");
    const formatted_date = `${year}-${month}-${day}`;
    const get_date = new Date(formatted_date);
    const get_day = get_date.getDay();
    return week_days[get_day];
}