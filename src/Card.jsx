import profilePic from "./assets/disappointed.svg";

const Card = () => {
  return (
    <div className="card">
      <img className="card-image" src={profilePic} alt="profile picture" />
      <h2 className="card-title">Pero Peric</h2>
      <p className="card-text">I'm working and listening to the music!</p>
    </div>
  );
};

export default Card;
