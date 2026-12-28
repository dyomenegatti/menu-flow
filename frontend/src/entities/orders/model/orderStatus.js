// Espelha o enum OrderStatus do backend (app/Enums/OrderStatus.php)

const ORDER_STATUS = {
    pending: { label: 'Novo', color: 'blue' },
    preparing: { label: 'Preparo', color: 'warning' },
    ready: { label: 'Pronto', color: 'success' },
    out_for_delivery: { label: 'Em entrega', color: 'deep-purple' },
    delivered: { label: 'Entregue', color: 'grey' },
    cancelled: { label: 'Cancelado', color: 'error' }
};

// Para onde cada status pode ir (igual ao allowedTransitions() do backend)
const STATUS_TRANSITIONS = {
    pending: ['preparing', 'cancelled'],
    preparing: ['ready', 'cancelled'],
    ready: ['out_for_delivery', 'cancelled'],
    out_for_delivery: ['delivered', 'cancelled'],
    delivered: [],
    cancelled: []
};

// Só delivery sai para entrega; mesa e retirada vão de "pronto" direto para "entregue"
function getTransitions(status, type) {
    if (status === 'ready' && type && type !== 'delivery') {
        return ['delivered', 'cancelled'];
    }

    return STATUS_TRANSITIONS[status] ?? [];
}

// Texto e ícone do botão principal para chegar em cada status
const NEXT_STEP = {
    preparing: { label: 'Iniciar preparo', icon: 'mdi-chef-hat' },
    ready: { label: 'Marcar como pronto', icon: 'mdi-check-circle-outline' },
    out_for_delivery: { label: 'Saiu para entrega', icon: 'mdi-moped' },
    delivered: { label: 'Marcar como entregue', icon: 'mdi-check-all' }
};

const OPEN_STATUSES = ['pending', 'preparing', 'ready', 'out_for_delivery'];

export function getOrderStatus(status) {
    return ORDER_STATUS[status] ?? { label: status, color: 'grey' };
}

export function isOrderOpen(order) {
    return OPEN_STATUSES.includes(order.status);
}

export function canCancel(status) {
    return (STATUS_TRANSITIONS[status] ?? []).includes('cancelled');
}

// Opções do menu "Alterar status" (sem o cancelar, que tem item próprio)
export function getStatusOptions(status, type) {
    return getTransitions(status, type)
        .filter(next => next !== 'cancelled')
        .map(next => ({ value: next, label: getOrderStatus(next).label }));
}

// Próximo passo natural do pedido, ou null se ele já terminou
export function getNextStep(status, type) {
    const next = getTransitions(status, type).find(s => s !== 'cancelled');

    return next ? { status: next, ...NEXT_STEP[next] } : null;
}

// Conta ainda não paga (paid_at vai ser criado no backend).
// Pedido cancelado não conta como conta aberta.
export function isBillOpen(order) {
    return !order.paid_at && order.status !== 'cancelled';
}
