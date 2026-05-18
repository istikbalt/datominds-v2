const submit = async (e) => {
  e.preventDefault()
  setLoading(true)

  try {
    const res = await fetch('https://formsubmit.co/ajax/info@datominds.com', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        service: form.service,
        message: form.message,
        _subject: `New inquiry from ${form.name} — Datominds`,
      })
    })
    const data = await res.json()
    if (data.success === 'true' || data.success === true) {
      setSent(true)
    } else {
      alert('Something went wrong. Please try again.')
    }
  } catch (err) {
    alert('Network error. Please try again.')
  } finally {
    setLoading(false)
  }
}