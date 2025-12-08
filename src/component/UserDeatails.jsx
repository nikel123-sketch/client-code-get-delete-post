import React from 'react';
import { useLoaderData } from 'react-router';

const UserDeatails = () => {
    const detailsdata=useLoaderData();
    console.log(detailsdata)
    return (
        <div>
            <h1>this is user details</h1>
        </div>
    );
};

export default UserDeatails;