import React from 'react'; // No need for useState/useEffect here anymore
import './GithubProfile.css';

const GithubProfile = ({ data, isLoading }) => {
    // 1. Handle Loading State from props
    if (isLoading) return <div className="loader">Loading...</div>;
    
    // 2. Handle missing data
    if (!data) return <div className="loader">No data found</div>;

    return (
        <div className="profile-container">
            <div className="profile-card">
                <img src={data.avatar_url} alt="avatar" className="avatar" />
                <h1 className="name">{data.name}</h1>
                <p className="username">@{data.login}</p>
                <p className="bio">{data.bio || "No bio available"}</p>
                
                <div className="stats-row">
                    <div className="stat-item">
                        <span className="stat-count">{data.public_repos}</span>
                        <span className="stat-label">Repos</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-count">{data.followers}</span>
                        <span className="stat-label">Followers</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-count">{data.following}</span>
                        <span className="stat-label">Following</span>
                    </div>
                </div>

                <a href={data.html_url} target="_blank" rel="noreferrer" className="profile-link">
                    View on GitHub
                </a>
            </div>
        </div>
    );
};

export default GithubProfile;
