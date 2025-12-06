import React, { useState, useEffect } from 'react';

function ResultPage() {
    const [results, setResults] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Using the specific IP as preferred by the user
                const response = await fetch('http://192.168.1.13:5000/api/results');
                const data = await response.json();
                if (data && data.length > 0) {
                    const processedData = data.map(item => {
                        let issues = [];
                        if (typeof item.issues === 'string') {
                            try {
                                issues = JSON.parse(item.issues);
                            } catch (e) {
                                issues = [];
                            }
                        } else {
                            issues = item.issues || [];
                        }
                        return { ...item, issues };
                    });
                    setResults(processedData);
                }
            } catch (error) {
                console.error("Error fetching results:", error);
            }
        };

        // Poll every 2 seconds
        fetchData();
        const interval = setInterval(fetchData, 2000);
        return () => clearInterval(interval);
    }, []);

    const translateIssue = (issue) => {
        if (issue.includes('Less than 12 characters')) return 'ລະຫັດຜ່ານຕ້ອງມີຄວາມຍາວຢ່າງໜ້ອຍ 12 ຕົວອັກສອນ';
        if (issue.includes('Missing uppercase letter')) return 'ຕ້ອງມີຕົວພິມໃຫຍ່ (A-Z) ຢ່າງໜ້ອຍ 1 ຕົວ';
        if (issue.includes('Missing lowercase letter')) return 'ຕ້ອງມີຕົວພິມນ້ອຍ (a-z) ຢ່າງໜ້ອຍ 1 ຕົວ';
        if (issue.includes('Missing number')) return 'ຕ້ອງມີຕົວເລກ (0-9) ຢ່າງໜ້ອຍ 1 ຕົວ';
        if (issue.includes('Missing special character')) return 'ຕ້ອງມີຕົວອັກສອນພິເສດ (!@#$...)';
        return issue;
    };

    if (results.length === 0) {
        return (
            <div className="container result-card">
                <h2>ກຳລັງລໍຖ້າຂໍ້ມູນ... (Waiting for Data...)</h2>
                <p className="blink">READY TO SCAN...</p>
            </div>
        );
    }

    // Use container-full for full width
    return (
        <div className="container-full">
            <h1 className="monitor-title">ຈໍສະແດງຜົນ (MONITOR)</h1>

            <div className="results-grid-header">
                <div className="grid-col">PLAYER INFO (ຜູ້ຫຼິ້ນ)</div>
                <div className="grid-col">SECURITY IMPROVEMENTS (ຄຳແນະນຳຄວາມປອດໄພ)</div>
            </div>

            <div className="results-list">
                {results.map((item) => (
                    <div key={item.id} className={`result-row ${item.is_secure ? 'row-secure-bg' : 'row-insecure-bg'}`}>
                        {/* LEFT COLUMN: INFO */}
                        <div className="result-left">
                            <div className="player-name">{item.username}</div>
                            <div className="player-pass">{item.password_attempt}</div>
                            <div className="player-status">
                                {item.is_secure ? 'SECURE (ປອດໄພ)' : 'AT RISK (ບໍ່ປອດໄພ)'}
                            </div>
                        </div>

                        {/* RIGHT COLUMN: IMPROVEMENTS */}
                        <div className="result-right">
                            {item.is_secure ? (
                                <div className="secure-badge">
                                    ✔ PASSWORD SECURE
                                </div>
                            ) : (
                                <ul className="issue-list">
                                    {item.issues.map((issue, idx) => (
                                        <li key={idx}>⚠ {translateIssue(issue)}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.8rem', opacity: 0.6 }}>
                Auto-refreshing every 2s
            </div>
        </div>
    );
}

export default ResultPage;
