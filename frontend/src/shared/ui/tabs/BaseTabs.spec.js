import { mount } from '@vue/test-utils';
import { createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';

import BaseTabs from './BaseTabs.vue';

global.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
};

const vuetify = createVuetify({ components, directives });

const tabs = [
    { title: 'Tudo', value: 'all', count: 3 },
    { title: 'Delivery', value: 'delivery', icon: 'mdi-moped', count: 1 },
    { title: 'Retirada', value: 'pickup', count: 0 }
];

function mountTabs(options = {}) {
    return mount(BaseTabs, {
        global: { plugins: [vuetify] },
        ...options,
        props: { tabs, ...options.props }
    });
}

it('deve renderizar o título e a contagem de cada aba, inclusive zero', () => {
    const wrapper = mountTabs();

    expect(wrapper.text()).toContain('Tudo');
    expect(wrapper.text()).toContain('Delivery');

    const counts = wrapper.findAll('.base-tabs__count').map(el => el.text());
    expect(counts).toEqual(['3', '1', '0']);
});

it('deve selecionar a primeira aba quando não recebe v-model', () => {
    const wrapper = mountTabs();

    expect(wrapper.emitted('update:modelValue')[0]).toEqual(['all']);
});

it('deve emitir a aba clicada no v-model', async () => {
    const wrapper = mountTabs({ props: { modelValue: 'all' } });

    await wrapper.findAll('.v-tab')[1].trigger('click');

    expect(wrapper.emitted('update:modelValue').at(-1)).toEqual(['delivery']);
});

it('não deve renderizar a área de conteúdo quando não há slots', () => {
    const wrapper = mountTabs();

    expect(wrapper.find('.v-window').exists()).toBe(false);
});

it('deve renderizar o conteúdo da aba ativa quando há slots', () => {
    const wrapper = mountTabs({
        props: { modelValue: 'all' },
        slots: { all: '<div class="painel-tudo">Conteúdo</div>' }
    });

    expect(wrapper.find('.painel-tudo').exists()).toBe(true);
});

it('deve aplicar a classe da variante', () => {
    const wrapper = mountTabs({ props: { variant: 'segmented' } });

    expect(wrapper.classes()).toContain('base-tabs--segmented');
});
