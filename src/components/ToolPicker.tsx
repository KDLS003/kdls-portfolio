'use client'

import Image from 'next/image'
import { useState } from 'react'
import { tools } from '../lib/content'

export default function ToolPicker() {
  const [selected, setSelected] = useState(0)
  const tool = tools[selected]

  return (
    <>
      <div>
        <div className="names" role="group" aria-label="Choose a tool">
          {tools.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div className="about-tool" aria-live="polite">
          <p>{tool.summary}</p>
          <a href={tool.href}>See the code on GitHub</a>
        </div>
      </div>
      <div className="screen">
        {tools.map((item, i) => (
          <Image
            key={item.name}
            src={item.image}
            width={item.width}
            height={item.height}
            sizes="(max-width: 760px) 100vw, 56vw"
            alt={item.alt}
            className={i === selected ? 'on' : undefined}
          />
        ))}
      </div>
    </>
  )
}
