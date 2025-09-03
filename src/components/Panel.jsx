import '../styles/panel.css';

export function Icon({ code }) {
    return <span className={'icon ' + code}></span>;
}

let counter = 1000;

export function Item({ title, cls, style, children }) {    
    return (
        <li 
            className={'item ' + cls} 
            title={title}
            style={style}
        >
            {children}
        </li>
    );
}

export default function Panel({
    itemList,
    vertical=false,
    pfloat=false,
    ifloat=false,
    border=false,
    bg=null,
    gap=0,
    itemSize='20pt',
}) {
    // panel configuration classes
    let pcls = vertical ? 'vpanel' : 'hpanel';
    if (pfloat) pcls += ' panel-float';
    if (border) pcls += ' panel-border';

    const panelStyle = {
        backgroundColor: bg,
    }

    // item configuration classes
    let icls = ifloat ? 'item-float' : '';
    const itemStyle = {
        margin: gap,
        fontSize: itemSize,
    }

    /*
        {
            title: 'Item title',
            content: 'content'
        }
    */

    // modify children atributes
    let items = itemList.map((item, index) => {
        return (
            <Item
                key={index}
                title={item.title}
                cls={icls}
                style={itemStyle}
            >
                {item.content}
            </Item>
        );
    });
    
    return (
        <div className={'panel ' + pcls} style={panelStyle}>
            <ul className='list'>
                {items}
            </ul>
        </div>
    );
}