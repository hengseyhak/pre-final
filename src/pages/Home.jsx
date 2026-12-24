import { useNavigate } from 'react-router';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <h1>Welcome to Campus Cafe!</h1>
      <p>Skip the lunch queue—browse today’s menu and pre-order your meal online.</p>
      <button onClick={() => navigate('/menu')} className="btn-primary btn-large">
        Order Now
      </button>
    </div>
  );
}

export default Home;
