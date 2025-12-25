import profilePic from '../assets/chrolo.jpg';


function Card() {
    return (
        <div className="card">
            <img className="card-image" src={profilePic} alt="Profile picture" />
            <h2 className="card-title">Mark Justin</h2>
            <p className="card-text">Backend Developer</p>
            <button className="bg-violet-500 text-white px-4 py-2 rounded">Click Me</button>
        </div>

    );

}

export default Card;