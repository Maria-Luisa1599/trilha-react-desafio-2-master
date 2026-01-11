import React from 'react'

import { ItemContainer } from './styles';

function ItemRepo({repo, handleRemoveRepo}) {

  const handleRemove = () => {
    handleRemoveRepo(repo.id)
  }

  return (
    <ItemContainer>
        <h3>{repo.name}</h3>
        <p>{repo.full_name}</p>
        <div>
          <a href={repo.html_url} rel="noreferrer" target="_blank">Ver repositório</a><br />
          <button href="#"  rel="noreferrer" onClick={handleRemove} className="remover">Remover</button>
        </div>
        <hr />
    </ItemContainer>
  )
}

export default ItemRepo;
