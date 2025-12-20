function Food() {

    const food1 = "Fries";
    const food2 = "Pizza";
    const food3 = "Burger";

    return (
        <>
            <h1>This is Food Page</h1>
            <br></br>
            <ul>
                <li>{food1}</li>
                <li>{food2}</li>
                <li>{food3.toUpperCase()}</li>
            </ul>
        </>
    );

}

export default Food;