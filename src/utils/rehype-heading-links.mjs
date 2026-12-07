// Adds a small "#" link to every h2/h3 that has an id, so a section can be linked to.
// No dependency: walks the HTML tree Astro hands to rehype plugins.
export default function rehypeHeadingLinks() {
  const walk = (node) => {
    if (node.type === 'element' && (node.tagName === 'h2' || node.tagName === 'h3') && node.properties?.id) {
      node.children.push({
        type: 'element',
        tagName: 'a',
        properties: { className: ['anchor'], href: `#${node.properties.id}`, ariaLabel: 'Link to this section' },
        children: [{ type: 'text', value: '#' }],
      });
      return;
    }
    node.children?.forEach(walk);
  };
  return (tree) => walk(tree);
}
