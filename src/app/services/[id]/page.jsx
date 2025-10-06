import React from 'react'

export default function ServicesPage({params}) {

    const id = params.id

  return (
    <div>
        <h2>This is ServicePage</h2>
        <p>{id}</p>
    </div>
  )
}
