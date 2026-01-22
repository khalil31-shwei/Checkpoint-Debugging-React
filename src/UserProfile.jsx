import React from 'react';
import PropTypes from 'prop-types';

function UserProfile({ user }) {
    // BUG: Expects 'user' prop, but might get undefined if parent passes wrong prop name.
    // This will throw "Cannot read properties of undefined (reading 'name')"
    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0' }}>
            <h2>User Profile</h2>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
        </div>
    );
}

UserProfile.propTypes = {
    user: PropTypes.shape({
        name: PropTypes.string,
        email: PropTypes.string
    })
};

export default UserProfile;
