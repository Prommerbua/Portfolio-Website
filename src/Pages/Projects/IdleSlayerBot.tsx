import { useEffect, useState } from 'react'
import { Button, Col, Container, Row } from 'react-bootstrap'
import { FaDownload, FaGithub, FaLinux, FaWindows } from 'react-icons/fa'
import banner from '../../Assets/Images/IdleSlayerBot/banner.png'
import dashboard from '../../Assets/Images/IdleSlayerBot/dashboard.png'

const REPO = 'Prommerbua/idle-slayer-bot'
const RELEASES = `https://github.com/${REPO}/releases/latest`

interface Asset {
    name: string;
    browser_download_url: string;
}

interface Release {
    tag_name: string;
    published_at: string;
    assets: Asset[];
}

// The newest release, read from GitHub when the page opens: a new release needs no change here.
const useLatestRelease = () => {
    const [release, setRelease] = useState<Release | null>(null)
    const [failed, setFailed] = useState(false)

    useEffect(() => {
        fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } })
            .then(response => response.ok ? response.json() : Promise.reject(response.status))
            .then(setRelease)
            .catch(() => setFailed(true))
    }, [])

    return { release, failed }
}

const asset = (release: Release | null, suffix: string) =>
    release?.assets.find(a => a.name.endsWith(suffix))?.browser_download_url

export const IdleSlayerBot = () => {
    const { release, failed } = useLatestRelease()
    const windows = asset(release, '-windows-x64.zip')
    const linux = asset(release, '-linux-x64.tar.gz')

    const features = [
        ['Runs', 'Jumps and boosts nonstop, takes portals and uses rage at Megahordes.'],
        ['Collects', 'Silver boxes, extra Daily Quests and the minions\' Daily Bonus, and sends the minions on their missions.'],
        ['Buys', 'Upgrades and equipment every few minutes, and claims quest rewards.'],
        ['Plays minigames', 'Chest Hunts, Bonus Stages 1 to 3, Ascending Heights and the Victor boss fight.'],
        ['Ascends', 'When the ascension bonus is worth it, and optionally spends Slayer Points on the Ascension Tree.'],
        ['Black screen', 'Turns every monitor black while the game and the bot keep running underneath.'],
    ]

    return (
        <>
            <div className='isb-banner'>
                <img src={banner} alt='Idle Slayer Bot: plays Idle Slayer for you, by reading the screen. Windows and Linux.' />
            </div>
            <Container className='d-flex flex-column mt-5' style={{ gap: '2em' }}>
                <Row className='justify-content-between' style={{ rowGap: '2em' }}>
                    <Col md={6}>
                        <h3>About</h3>
                        <p>
                            Idle Slayer Bot plays the Steam game <a href='https://store.steampowered.com/app/1353300/Idle_Slayer/'>Idle Slayer</a> for
                            you. It only looks at the game window and presses keys, the same way you would: it never touches the
                            game's memory, files or saves, and it never spends jewels.
                        </p>
                        <p>
                            It is written in Python with a PySide6 window, and builds on
                            the <a href='https://github.com/santiguti/idle-slayer-bot'>idle-slayer-bot</a> by santiguti (MIT
                            license), with improvements from my earlier AutoIt bot.
                        </p>
                    </Col>
                    <Col md={5}>
                        <div className='isb-download'>
                            <h3>Download</h3>
                            {release && <p className='isb-version'>Latest version: <strong>{release.tag_name}</strong> ({new Date(release.published_at).toLocaleDateString()})</p>}
                            {!release && !failed && <p className='isb-version'>Looking up the latest version…</p>}
                            <div className='d-flex flex-wrap' style={{ gap: '0.75em' }}>
                                <Button href={windows ?? RELEASES} className='isb-button' size='lg'>
                                    <FaWindows /> Windows
                                </Button>
                                <Button href={linux ?? RELEASES} className='isb-button' size='lg' variant='outline-light'>
                                    <FaLinux /> Linux
                                </Button>
                            </div>
                            <p className='isb-note'>
                                <FaDownload /> Unzip the folder and start <code>IdleSlayerBot.exe</code>. Windows may warn about an
                                unknown publisher the first time: choose <em>More info</em>, then <em>Run anyway</em>.
                            </p>
                            <p className='mb-0'>
                                <a href={`https://github.com/${REPO}`}><FaGithub /> Source code, changelog and help on GitHub</a>
                            </p>
                        </div>
                    </Col>
                </Row>
                <Row>
                    <Col>
                        <img className='isb-screenshot' src={dashboard} alt="The Idle Slayer Bot window while the bot plays: this run's purchases, the activity feed and the minions on their missions" />
                    </Col>
                </Row>
                <Row className='mb-5' style={{ rowGap: '1.5em' }}>
                    {features.map(([title, text]) => (
                        <Col md={4} sm={6} key={title}>
                            <h5>{title}</h5>
                            <p className='mb-0'>{text}</p>
                        </Col>
                    ))}
                </Row>
            </Container>
        </>
    )
}
