fetch('data.json')
  .then(res => res.json())
  .then(data => renderTree(data, document.getElementById('tree')));

function renderTree(node, container) {
  const nodeDiv = document.createElement('div');
  nodeDiv.className = 'node';

  const titleDiv = document.createElement('div');
  titleDiv.className = 'node-title';

  const arrow = document.createElement('span');
  arrow.className = 'arrow';

  const hasChildren = node.children && node.children.length > 0;
  arrow.textContent = hasChildren ? '▶' : '•';

  titleDiv.appendChild(arrow);
  titleDiv.appendChild(document.createTextNode(node.title));
  nodeDiv.appendChild(titleDiv);

  let childrenDiv;
  if (hasChildren) {
    childrenDiv = document.createElement('div');
    childrenDiv.className = 'children';

    node.children.forEach(child =>
      renderTree(child, childrenDiv)
    );

    titleDiv.onclick = () => {
      const open = childrenDiv.style.display === 'block';
      childrenDiv.style.display = open ? 'none' : 'block';
      arrow.textContent = open ? '▶' : '▼';
    };

    nodeDiv.appendChild(childrenDiv);
  }

  container.appendChild(nodeDiv);
}
