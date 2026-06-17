export default function Input({ label, type = 'text', value, onChange, required }) {
  return (
    <div className="mb-4">
      <label className="block text-xs mb-1" style={{ color: 'var(--brand-steel)' }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full px-3 py-2 rounded-lg outline-none"
        style={{ border: '0.5px solid #d0c5b8' }}
      />
    </div>
  )
}
