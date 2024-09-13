import React from 'react'

import Tag from '../../components/ui/Tag/Tag';
import Label from '../../components/ui/StatusTag/StatusTag';

function Home() {
  return (
    <div>
      <Tag text="Mathematics" course="math" />
      <Tag text="Biology" course="biology" />
      <Tag text="Physics" course="physics" />
      <Tag text="Chemistry" course="chemistry" />

      <Label text="Approved" status="approved" />
      <Label text="Waiting" status="waiting" />
      <Label text="Denied" status="denied" />
    </div>
  )
}

export default Home