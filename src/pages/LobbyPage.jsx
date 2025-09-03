import BaseLayout from '../layouts/BaseLayout.jsx';
import Panel from '../components/Panel.jsx';
import {Icon, Item } from '../components/Panel.jsx';
import './LobbyPage.css';

export default function LobbyPage() {
    return (
        <BaseLayout>
        <section>
            <h1>Conteudo!</h1>
            <div
                style={{
                    maxWidth: 500,
                    margin: '50px auto 10px auto'
                }}
            >
                <Panel
                    // pfloat={true}
                    ifloat={true}
                    itemSize={'70px'}
                    gap={10}

                    itemList={[
                        {
                            title: 'Button 1',
                            content: [
                                <Icon code={'bi bi-person'}/>,
                                <h6>Alunos</h6>,
                            ]
                        },
                        {
                            title: 'Button 2',
                            content: [
                                <Icon code={'bi bi-envelope-at'}/>,
                                <h6>Disciplinas</h6>,
                            ]
                        },
                        {
                            title: 'Button 3',
                            content: [
                                <Icon code={'bi bi-bank'}/>,
                                <h6>Pautas</h6>,
                            ],
                        },
                        {
                            title: 'Button 4',
                            content: [
                                <Icon code={'bi bi-bank'}/>,
                                <h6>Definicoes</h6>,
                            ],
                        },
                        {
                            title: 'Button 5',
                            content: [
                                <Icon code={'bi bi-envelope-at'}/>,
                                <h6>Calendario</h6>,
                            ]
                        },
                    ]}
                />
            </div>
                
        </section>
        </BaseLayout>
    );
}