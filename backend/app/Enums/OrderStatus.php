<?php

namespace App\Enums;

enum OrderStatus: string
{
    case Pending = 'pending';
    case Preparing = 'preparing';
    case Ready = 'ready';
    case OutForDelivery = 'out_for_delivery';
    case Delivered = 'delivered';
    case Cancelled = 'cancelled';

    public function canTransitionTo(self $next, ?OrderType $type): bool
    {
        return in_array($next, $this->allowedTransitions($type), true);
    }

    private function allowedTransitions(?OrderType $type): array
    {
        return match($this) {
            self::Pending => [self::Preparing, self::Cancelled],
            self::Preparing => [self::Ready, self::Cancelled],
            // Só delivery sai para entrega; mesa e retirada vão direto para entregue.
            // Pedido sem tipo (antigo) segue o fluxo de delivery.
            self::Ready => ($type ?? OrderType::Delivery) === OrderType::Delivery
                ? [self::OutForDelivery, self::Cancelled]
                : [self::Delivered, self::Cancelled],
            self::OutForDelivery => [self::Delivered, self::Cancelled],
            self::Delivered => [],
            self::Cancelled => []
        };
    }
}
