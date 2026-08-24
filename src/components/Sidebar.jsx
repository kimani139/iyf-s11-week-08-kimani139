function Sidebar() {
    return (
        <aside style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
        }}>
            <h3 style={{ 
                borderBottom: '2px solid #3498db',
                paddingBottom: '10px',
                marginBottom: '15px'
            }}>
                About
            </h3>
            <p style={{ color: '#666', lineHeight: '1.6' }}>
                CommunityHub is a platform for developers to share knowledge,
                ask questions, and connect with others in the tech community.
            </p>
        </aside>
    );
}

export default Sidebar;