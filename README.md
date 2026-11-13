Ember Link Action
==============================================================================
[![npm version](https://badge.fury.io/js/ember-link-action.svg)](https://badge.fury.io/js/ember-link-action)

> [!WARNING]
> **This addon is deprecated and no longer maintained.**
> Ember has done everything it offered natively since Ember 3.11: put the
> [`{{on}}` modifier](https://api.emberjs.com/ember/release/classes/Ember.Templates.helpers/methods/on?anchor=on)
> on `<LinkTo>`. The addon doesn't work on Ember 4.0 or later, because the
> `LinkComponent` it reopens was removed. On Ember 3.27–3.28 it triggers the
> `ember.built-in-components.reopen`, `ember.built-in-components.import` and
> `ember.built-in-components.legacy-arguments` deprecations.
>
> Please migrate as shown below and then remove the addon (`npm uninstall ember-link-action`).
> See [#304](https://github.com/e00dan/ember-link-action/issues/304) for background.

Migrating
------------------------------------------------------------------------------

Every migration below works on Ember 3.11 and later, with no addon.

### Octane (`<LinkTo>`)

```hbs
{{! before }}
<LinkTo @route='cart' @invokeAction={{this.testAction}}>Cart</LinkTo>

{{! after }}
<LinkTo @route='cart' {{on 'click' this.testAction}}>Cart</LinkTo>
```

With parameters:

```hbs
{{! before }}
<LinkTo @route='cart' @invokeAction={{fn this.testAction 'value1' 'value2'}}>Cart</LinkTo>

{{! after }}
<LinkTo @route='cart' {{on 'click' (fn this.testAction 'value1' 'value2')}}>Cart</LinkTo>
```

In a `.gjs`/`.gts` template, import what you use:

```gjs
import { LinkTo } from '@ember/routing';
import { on } from '@ember/modifier';
import { fn } from '@ember/helper';
```

### Classic (`{{link-to}}` and the `action` helper)

This applies only to Ember 3.x. Ember 4+ removed positional `{{link-to}}`
arguments, and later versions removed the `action` helper as well. Before
upgrading past Ember 3, convert classic templates to the Octane form above.

```hbs
{{! before }}
{{#link-to 'cart' invokeAction=(action 'testAction' param1 param2)}}
  Cart
{{/link-to}}

{{! after }}
<LinkTo @route='cart' {{on 'click' (action 'testAction' param1 param2)}}>
  Cart
</LinkTo>
```

### Behavior compared to the addon

This was checked with acceptance tests on Ember 3.26, 3.28 and 7.4:

* The handler fires in the same situations as `@invokeAction` did: normal clicks,
  Ctrl/Cmd-clicks (which Ember leaves to the browser, e.g. to open a new tab),
  `@disabled` links, and links to the route you are already on.
* The handler runs slightly earlier than `@invokeAction` did. Both run before
  the transition starts, so in practice nothing changes.
* The handler also receives the click `Event` as its last argument. The addon
  called the action without any arguments.
* The link still renders a real `<a href="...">`.

### Preventing the transition

The addon never let you cancel the transition. If you need that, use the
router's public API. It also covers every other way of leaving the route:

```js
import { service } from '@ember/service';

export default class extends Component {
  @service router;

  constructor() {
    super(...arguments);
    this.router.on('routeWillChange', (transition) => {
      if (this.hasUnsavedChanges) transition.abort();
    });
  }
}
```

If you know ahead of time that the link shouldn't navigate, use
`@disabled={{this.isBlocked}}`. The `{{on 'click'}}` handler still fires on a
disabled link. Calling `event.preventDefault()` in the handler does **not**
stop the transition.

Legacy usage
------------------------------------------------------------------------------

<details>
<summary>Original documentation (for existing Ember 3.x apps only)</summary>

### Octane

You can pass an action as `@invokeAction` attribute of `LinkTo` component:

``` hbs
<LinkTo @route='cart' @invokeAction={{this.testAction}}>Cart</LinkTo>
```

``` hbs
<LinkTo @route='cart' @invokeAction={{fn this.testAction 'value1' 'value2'}}>
  Cart
</LinkTo>
```

### Classic

You can pass closure action as `invokeAction` attribute of `{{link-to}}` component:

``` hbs
{{#link-to 'cart' invokeAction=(action 'testAction')}}
  Cart
{{/link-to}}
```

To pass parameters to action you can use:

``` hbs
{{#link-to 'cart' invokeAction=(action 'testAction' param1 param2)}}
  Cart
{{/link-to}}
```

### Compatibility

* Ember.js v3.12 up to v3.28 (does **not** work on Ember 4.0+)
* Ember CLI v2.13 or above
* Node.js v10 or above

For `>= 2.0.0 AND < 3` compatibility use version `1.0.0`.

For `1.13.13` compatibility use version `0.0.37`.

</details>

License
------------------------------------------------------------------------------

This project is licensed under the [MIT License](LICENSE.md).
