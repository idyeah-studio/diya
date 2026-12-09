import { AtomicSidebar } from '../AtomicSidebar'
import { RelightSteps } from '../community/RelightSteps'
import { RELIGHT_PATH } from '../site/links'

/**
 * /explore?area=pro: the landing's Relight section beside the library. The
 * same pitch and door as the home page, then the three pictures (screenshot,
 * questions, the screen in DIYA).
 */
export function ProPage() {
  return (
    <main id="content" className="gallery-study component-library catalog-pro-page" data-area="pro">
      <div className="gallery-study-backdrop" aria-hidden="true" />
      <AtomicSidebar page="pro" />
      <div className="component-document">
        <article className="rl-page" aria-labelledby="relight-title">
          <header className="rl-head">
            <div>
              <p className="site-relight">
                <span className="site-relight-name">Relight</span>
              </p>
              <h1 id="relight-title">Convert a picture to a screen.</h1>
            </div>
            <div className="rl-body">
              <p>Bring any picture of a screen, answer a few questions, and get working DIYA code back.</p>
              <div className="rl-try-row">
                <a className="rl-try" href={RELIGHT_PATH}>
                  Try one free
                </a>
                <span>No card needed.</span>
              </div>
            </div>
          </header>
          <RelightSteps />
        </article>
      </div>
    </main>
  )
}
