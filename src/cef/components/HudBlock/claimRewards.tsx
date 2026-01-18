import "./claimRewards.less";
import React, { Component } from "react";
import {CustomEvent} from '../../modules/custom.event';
import {CustomEventHandler} from '../../../shared/custom.event';

export class HudClaimRewards extends Component<
  {},
  {
    show: boolean;
    player?: string;
  }
> {
  ev: CustomEventHandler;
  constructor(props: any) {
    super(props);

    this.state = {
      show: true,
    };
    this.ev = CustomEvent.register('hud:gamebox', (show: boolean) => {
        this.setState( { ...this.state, show} );
    })
  }

  componentWillUnmount() {
    if (this.ev) this.ev.destroy();
  }

  hideGame = () => {
    this.setState({ show: false });
  };

  render() {
    if (!this.state.show) return <></>;
    return (
      <>
        <div className="hud-claimRewards">
          <span>claim free reward</span>
          <span>for every 2 hour played</span>
        </div>
      </>
    );
  }
}
