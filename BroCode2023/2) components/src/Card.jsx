import profilePic from './assets/react.svg'

function Card() {
    return(
        //// class is reserved keyword in jsx (JavaScript XML)
        //// use className to set element's class
        <div className="card">
            {/* include placeholder image */}
            {/* <img src="https://via.placeholder.com/150"></img> */}
            <img className="card-image" src={profilePic} alt="profile picture"></img>
            <h2 className="card-title">Bro Code</h2>
            <p className="card-text">I make Youtube videos and play video games</p>
        </div>
    );
}

export default Card