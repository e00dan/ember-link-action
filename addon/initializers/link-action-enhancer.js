import LinkComponent from '@ember/routing/link-component';
import { deprecate } from '@ember/debug';

export const LinkActionOverride = {
  init() {
    this._super(...arguments);

    if (this.invokeAction) {
      this._attachActionEvent();
    }
  },
  willDestroyElement() {
    if (this.invokeAction) {
      this._detachActionEvent();
    }
  },

  _sendInvokeAction() {
    this.invokeAction();
  },
  _attachActionEvent() {
    this.on(this.eventName, this, this._sendInvokeAction);
  },
  _detachActionEvent() {
    this.off(this.eventName, this, this._sendInvokeAction);
  }
};

export function initialize() {
  deprecate(
    'ember-link-action is deprecated. Replace `@invokeAction={{this.myAction}}` with ' +
      "`{{on 'click' this.myAction}}` on <LinkTo> and remove the addon. " +
      'It does not work on Ember 4.0+.',
    false,
    {
      id: 'ember-link-action.deprecated',
      until: '3.0.0',
      for: 'ember-link-action',
      since: { available: '2.1.0', enabled: '2.1.0' },
      url: 'https://github.com/e00dan/ember-link-action#migrating'
    }
  );

  LinkComponent.reopen(LinkActionOverride);
}

export default {
  name: 'link-action-enhancer',
  initialize
};
