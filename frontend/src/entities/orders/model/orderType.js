// Espelha o enum OrderType do backend (app/Enums/OrderType.php)

const ORDER_TYPE = {
    table: { label: 'Mesa', icon: 'mdi-silverware-fork-knife', color: 'primary' },
    delivery: { label: 'Delivery', icon: 'mdi-moped', color: 'deep-purple' },
    pickup: { label: 'Retirada', icon: 'mdi-shopping-outline', color: 'blue' }
};

export function getOrderType(type) {
    return ORDER_TYPE[type] ?? ORDER_TYPE.delivery;
}

// "Mesa 5" para mesa, nome do cliente para os outros
export function getOrderTitle(order) {
    return order.type === 'table'
        ? `Mesa ${order.table_number}`
        : order.customer_name;
}

// Onde o pedido vai ser entregue
export function getOrderLocation(order) {
    if (order.type === 'table') {
        return `Mesa ${order.table_number}`;
    }

    if (order.type === 'pickup') {
        return 'Retirada no balcão';
    }

    const street = [order.address, order.number].filter(Boolean).join(', ');

    return [street, order.neighborhood].filter(Boolean).join(' - ') || 'Endereço não informado';
}
