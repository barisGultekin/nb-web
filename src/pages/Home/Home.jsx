import React from 'react'

import Tag from '../../components/ui/Tag/Tag';
import StatusTag from '../../components/ui/StatusTag/StatusTag';
import TimeTag from '../../components/ui/TimeTag/TimeTag';

function Home() {
  return (
    <div>
      <Tag text="Mathematics" course="math" />
      <Tag text="Biology" course="biology" />
      <Tag text="Physics" course="physics" />
      <Tag text="Chemistry" course="chemistry" />

      <StatusTag text="Approved" status="approved" />
      <StatusTag text="Waiting" status="waiting" />
      <StatusTag text="Denied" status="denied" />

      <TimeTag text="08:30"/>
    </div>
  )
}

export default Home