function PostCard({ title, excerpt, author, date, likes, onLike }) {
    return (
        <article style={{
            backgroundColor: 'white',
            padding: '20px',
            marginBottom: '15px',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
        }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#2c3e50' }}>
                {title}
            </h3>
            <p style={{ color: '#666', margin: '0 0 15px 0' }}>
                {excerpt}
            </p>
            <div style={{
                display: 'flex',
                gap: '20px',
                fontSize: '14px',
                color: '#888',
                alignItems: 'center'
            }}>
                <span>✍️ {author}</span>
                <span>📅 {date}</span>
                <button 
                    onClick={onLike}
                    style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#e74c3c',
                        fontSize: '14px'
                    }}
                >
                    ❤️ {likes}
                </button>
            </div>
        </article>
    );
}

export default PostCard;