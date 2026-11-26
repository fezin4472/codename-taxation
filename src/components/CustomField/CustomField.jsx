import './CustomField.css'

function CustomField({ label, rows, value = "", ...props}) {
    return (
        <div className='CustomField-root'>
            <span>{label}</span>
            {rows ? (
                <textarea
                    {...props}
                    rows={rows}
                    value={value}
                    className='CustomField-input'
                />
            ) : (
                <input
                    {...props}
                    value={value}
                    className='CustomField-input'
                />
            )}
        </div>
    );
}

export default CustomField;