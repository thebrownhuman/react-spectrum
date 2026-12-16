/*
 * Copyright 2026 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */

import {act, pointerMap, render} from '@react-spectrum/test-utils-internal';
import {CalendarDateTime, toZoned} from '@internationalized/date';
import {DatePicker} from '../src/DatePicker';
import {DateRangePicker} from '../src/DateRangePicker';
import React from 'react';
import userEvent from '@testing-library/user-event';

describe('DatePicker', () => {
  let user;
  beforeAll(() => {
    jest.useFakeTimers();
    user = userEvent.setup({delay: null, pointerMap});
  });

  afterEach(() => {
    act(() => jest.runAllTimers());
  });

  it('uses the time zone of placeholderValue when a date is picked in an empty field', async () => {
    let onChange = jest.fn();
    let placeholderValue = toZoned(new CalendarDateTime(2026, 11, 1, 9, 30), 'UTC');
    let {getByRole, getAllByRole} = render(
      <DatePicker label="Date" placeholderValue={placeholderValue} onChange={onChange} />
    );

    await user.click(getByRole('button'));
    let cell = getAllByRole('gridcell').find(cell => cell.textContent === '2');
    await user.click(cell!.children[0]);

    expect(onChange).toHaveBeenCalledTimes(1);
    let value = onChange.mock.calls[0][0];
    expect(value.toString()).toBe('2026-11-02T09:30:00+00:00[UTC]');
  });
});

describe('DateRangePicker', () => {
  let user;
  beforeAll(() => {
    jest.useFakeTimers();
    user = userEvent.setup({delay: null, pointerMap});
  });

  afterEach(() => {
    act(() => jest.runAllTimers());
  });

  it('uses the time zone of placeholderValue when a range is picked in an empty field', async () => {
    let onChange = jest.fn();
    let placeholderValue = toZoned(new CalendarDateTime(2026, 11, 1, 9, 30), 'UTC');
    let {getByRole, getAllByRole} = render(
      <DateRangePicker label="Dates" placeholderValue={placeholderValue} onChange={onChange} />
    );

    await user.click(getByRole('button'));
    let cells = getAllByRole('gridcell');
    await user.click(cells.find(cell => cell.textContent === '2')!.children[0]);
    await user.click(cells.find(cell => cell.textContent === '5')!.children[0]);

    expect(onChange).toHaveBeenCalledTimes(1);
    let {start, end} = onChange.mock.calls[0][0];
    expect(start.toString()).toBe('2026-11-02T09:30:00+00:00[UTC]');
    expect(end.toString()).toBe('2026-11-05T09:30:00+00:00[UTC]');
  });
});
