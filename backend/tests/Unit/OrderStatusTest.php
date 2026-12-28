<?php

namespace Tests\Unit;

use App\Enums\OrderStatus;
use App\Enums\OrderType;
use PHPUnit\Framework\TestCase;

class OrderStatusTest extends TestCase
{
    public function test_delivery_pronto_sai_para_entrega(): void
    {
        $this->assertTrue(OrderStatus::Ready->canTransitionTo(OrderStatus::OutForDelivery, OrderType::Delivery));
        $this->assertFalse(OrderStatus::Ready->canTransitionTo(OrderStatus::Delivered, OrderType::Delivery));
    }

    public function test_mesa_e_retirada_pronto_vao_direto_para_entregue(): void
    {
        foreach ([OrderType::Table, OrderType::Pickup] as $type) {
            $this->assertTrue(OrderStatus::Ready->canTransitionTo(OrderStatus::Delivered, $type));
            $this->assertFalse(OrderStatus::Ready->canTransitionTo(OrderStatus::OutForDelivery, $type));
        }
    }

    public function test_pedido_sem_tipo_segue_fluxo_de_delivery(): void
    {
        $this->assertTrue(OrderStatus::Ready->canTransitionTo(OrderStatus::OutForDelivery, null));
    }

    public function test_nao_volta_status_e_status_final_nao_muda(): void
    {
        $this->assertFalse(OrderStatus::Preparing->canTransitionTo(OrderStatus::Pending, OrderType::Table));
        $this->assertFalse(OrderStatus::Delivered->canTransitionTo(OrderStatus::Cancelled, OrderType::Table));
    }

    public function test_qualquer_status_aberto_pode_ser_cancelado(): void
    {
        foreach ([OrderStatus::Pending, OrderStatus::Preparing, OrderStatus::Ready, OrderStatus::OutForDelivery] as $status) {
            $this->assertTrue($status->canTransitionTo(OrderStatus::Cancelled, OrderType::Delivery));
        }
    }
}
