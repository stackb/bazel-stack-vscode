import * as vscode from 'vscode';

import { GazelleConfiguration } from './configuration';
import { GazelleSettings } from './settings';
import { GazelleWizard } from './wizard';
import { CommandName } from '../bezel/constants';
import { MultiStepInput } from '../multiStepInput';
import { LaunchableComponent, LaunchArgs } from '../bezel/status';

export class Gazelle extends LaunchableComponent<GazelleConfiguration> {
  constructor(public readonly settings: GazelleSettings) {
    super('GAZ', settings, CommandName.GazelleRunner, 'Gazelle');
    vscode.workspace.createFileSystemWatcher
  }

  async startInternal(): Promise<void> {
    // start calls settings such that we discover a configuration error upon
    // startup.
    await this.settings.get();
  }

  async shouldLaunch(e: Error): Promise<boolean> {
    return false;
  }

  /**
   * @override 
   */
  async launchInternal(): Promise<void> {
    const cfg = await this.settings.get();
  }

  /**
   * getLaunchArgs should return the command line arguments.
   */
  async getLaunchArgs(): Promise<LaunchArgs | undefined> {
    const wizard = new GazelleWizard(new MultiStepInput(vscode.window));
    await wizard.run();

    const command = wizard.getCommand();
    const targets = wizard.getTargets();
    if (!command) {
      return undefined;
    }
    if (!targets.length) {
      return;
    }

    const settings = await this.settings.get();

    return {
      command: [
        settings.executable!,
        ...(settings.options?.slice() || []),
        "'" + wizard.getCommand() + "'",
        ...wizard.getTargets(),
      ],
      showSuccessfulLaunchTerminal: true,
      showFailedLaunchTerminal: true,
      cwd: wizard.getWorkingDirectory(),
    };

  }

  async stopInternal(): Promise<void> { }
}
