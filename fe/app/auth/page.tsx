import Login from '@/components/ui/Auth/Login';
import { Button } from '@/components/ui/button';
import React from 'react'

export default function Home() {
    return (
        <div className='auth-sso' style={{ background: "black" }}>
            <Login />
        </div>
    );
}
