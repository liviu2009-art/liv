import { program } from 'commander';
import chalk from 'chalk';
import { TodoManager } from './todoManager.js';

const manager = new TodoManager();

program
  .name('todo')
  .description('A powerful command-line todo task manager')
  .version('1.0.0');

program
  .command('add <task>')
  .description('Add a new todo task')
  .action((task) => {
    manager.addTask(task);
    console.log(chalk.green(`✓ Task added: "${task}"`));
  });

program
  .command('list')
  .description('List all todo tasks')
  .action(() => {
    const tasks = manager.getTasks();
    if (tasks.length === 0) {
      console.log(chalk.yellow('No tasks found. Add one with: todo add <task>'));
      return;
    }
    console.log(chalk.blue('\n📋 Your Tasks:\n'));
    tasks.forEach((task, index) => {
      const status = task.completed ? chalk.strikethrough(chalk.gray(task.text)) : task.text;
      const checkbox = task.completed ? chalk.green('✓') : chalk.gray('○');
      console.log(`  ${checkbox} ${index + 1}. ${status}`);
    });
    console.log();
  });

program
  .command('complete <index>')
  .description('Mark a task as complete')
  .action((index) => {
    if (manager.completeTask(parseInt(index) - 1)) {
      console.log(chalk.green('✓ Task marked as complete!'));
    } else {
      console.log(chalk.red('✗ Invalid task index'));
    }
  });

program
  .command('delete <index>')
  .description('Delete a todo task')
  .action((index) => {
    if (manager.deleteTask(parseInt(index) - 1)) {
      console.log(chalk.green('✓ Task deleted!'));
    } else {
      console.log(chalk.red('✗ Invalid task index'));
    }
  });

program
  .command('clear-completed')
  .description('Clear all completed tasks')
  .action(() => {
    manager.clearCompleted();
    console.log(chalk.green('✓ Completed tasks cleared!'));
  });

program.parse(process.argv);