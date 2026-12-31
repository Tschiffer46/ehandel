import logo from '../assets/logo.svg'
import logoVit from '../assets/logo-vit.svg'

// logo.svg är för ljus bakgrund, logo-vit.svg för mörk.
export default function Brand({ onDark = false }: { onDark?: boolean }) {
  return (
    <a className="brand" href="https://agiletransition.se">
      <img src={onDark ? logoVit : logo} width="864" height="100" alt="Agile Transition E-handel" />
    </a>
  )
}
