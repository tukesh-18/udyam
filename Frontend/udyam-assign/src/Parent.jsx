import React from 'react'
import Step1Form from './Step1form.jsx';
import Step2Form from './Step2Form.jsx';
import { useState } from 'react';

const Parent = () => {

  const [ShowStep2, SetShowStep2] = useState(false);
  const [step1Id, setStep1Id] = useState(null);

  return (
    <div>
      {!ShowStep2 && <Step1Form onNext={(id) => {
        setStep1Id(id)
        SetShowStep2(true)
      }}
      />}

      {ShowStep2 && <Step2Form step1Id={step1Id} />}
    </div>
  )
}

export default Parent
