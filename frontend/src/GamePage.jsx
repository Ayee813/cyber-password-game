import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function GamePage() {
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleCheck = async (e) => {
        e.preventDefault();
        if (!name || !password) return;

        try {
            // Use the custom IP preferred by user or default
            await fetch('http://192.168.1.13:5000/api/check', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username: name, password: password }),
            });

            // Clear form and show feedback
            setName('');
            setPassword('');
            alert("ສົ່ງຂໍ້ມູນໄປທີ່ຈໍສະແດງຜົນແລ້ວ! (Sent to Monitor!)");
        } catch (error) {
            console.error("Connection Error", error);
            alert("ເກີດຂໍ້ຜິດພາດໃນການເຊື່ອມຕໍ່ (Connection Error)");
        }
    };

    return (
        <div className="mobile-login-wrapper">
            <div className="mobile-login-container">

                <div className="login-icon">
                    🔐
                </div>

                <h1 className="app-title">CYBER PASS<br /><span style={{ fontSize: '1rem' }}>ລະບົບກວດສອບຄວາມປອດໄພ</span></h1>

                <form onSubmit={handleCheck} className="login-form">
                    <div className="mobile-input-group">
                        <span className="input-icon">👤</span>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="ຊື່ຜູ້ຫຼິ້ນ (Name)"
                            required
                        />
                    </div>

                    <div className="mobile-input-group">
                        <span className="input-icon">🔑</span>
                        <input
                            type="text"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="ລະຫັດຜ່ານ (Password)"
                            autoComplete="off"
                            required
                        />
                    </div>

                    <button type="submit" className="login-btn">
                        CHECK SECURITY (ກວດສອບ)
                    </button>
                </form>

                <div className="login-footer">
                    <p>SECURE CONNECTION ESTABLISHED</p>
                </div>
            </div>
        </div>
    );
}

export default GamePage;
