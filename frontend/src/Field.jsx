// One line of a details pop-up. An empty value is shown as a dash.
function Field({ label, value }) {
  return (
    <div className="flex gap-3">
      <dt className="w-32 shrink-0 text-muted first-letter:uppercase">{label}</dt>
      <dd className="min-w-0 break-words">{value || '-'}</dd>
    </div>
  )
}

export default Field
