const site = (domain) => `https://www.google.com/s2/favicons?domain=${domain}&sz=64`
const dev = (name) => `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${name}/${name}-original.svg`

const icons = {
  LinkedIn: site('linkedin.com'),
  OutSystems: site('outsystems.com'),
  'Power Apps': site('powerapps.com'),
  'Microsoft Flows': site('make.powerautomate.com'),
  'C#': dev('csharp'),
  Java: dev('java'),
  Python: dev('python'),
  JavaScript: dev('javascript'),
  'VB.NET': dev('visualbasic'),
  VB6: dev('visualbasic'),
  PHP: dev('php'),
  'ASP.NET': dev('dot-net'),
  Angular: dev('angular'),
  React: dev('react'),
  Flutter: dev('flutter'),
  HTML5: dev('html5'),
  CSS: dev('css3'),
  WordPress: dev('wordpress'),
  SQL: dev('microsoftsqlserver'),
  PostgreSQL: dev('postgresql'),
  MySQL: dev('mysql'),
}

export default function Icon({ name }) {
  if (!icons[name]) return null
  return (
    <img
      src={icons[name]}
      alt=""
      width="20"
      height="20"
      style={{ verticalAlign: '-4px', marginRight: '0.45rem' }}
      onError={(e) => (e.currentTarget.style.display = 'none')}
    />
  )
}
