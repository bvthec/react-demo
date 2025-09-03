import Panel from '../components/Panel.jsx';
import { Icon, Item } from '../components/Panel.jsx';
import '../styles/baseLayout.css';

export function Header() {
    return (
        <header className='p-3'>
            <h2>Painel Principal</h2>
        </header>
    );
}

export function Footer() {
    return (
        <footer className='p-4 text-center'>
            <p>Deta Technology</p>
        </footer>   
    );
}

export default function BaseLayout({ children }) {
    return (
        <div>
           <Header/>
            <div id='middle-content' className='container-fluid row p-0 m-0'>
                <aside className='col-1 p-0'>
                    <Panel
                        vertical={true}
                        pfloat={true}
                        bg={'#fff'}
    
                        itemList={[
                            {
                                title: 'Button 1',
                                content: <Icon code={'bi bi-person'}/>,
                            },
                            {
                                title: 'Button 2',
                                content: <Icon code={'bi bi-envelope-at'}/>,
                            },
                            {
                                title: 'Button 3',
                                content: <Icon code={'bi bi-bank'}/>,
                            }
                        ]}
                    />
                </aside>
                <main className='container-fluid col'>
                    {children}
                </main>
            </div>
           <Footer/>
        </div>
    );
}