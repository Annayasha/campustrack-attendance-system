import { useAppDispatch, useAppSelector } from "../app/hooks";

import {
  setAttendanceThreshold,
  setInstitutionName,
  setAcademicYear,
  toggleNotifications,
} from "../features/settings/settingsSlice";

function Settings() {
  const dispatch = useAppDispatch();

  const settings = useAppSelector((state) => state.settings);

  return (
    <div className="page-content">
      <div className="page-intro">
        <div>
          <h2>Application Settings</h2>
          <p>Customize your institution and attendance preferences.</p>
        </div>
      </div>

      <section className="panel settings-panel">
        <div className="settings-heading">
          <h3>Institution Information</h3>
          <p>Configure the basic academic information.</p>
        </div>

        <div className="settings-form">
          <label>
            Institution Name
            <input
              value={settings.institutionName}
              onChange={(event) =>
                dispatch(setInstitutionName(event.target.value))
              }
              placeholder="Enter institution name"
            />
          </label>

          <label>
            Academic Year
            <select
              value={settings.academicYear}
              onChange={(event) =>
                dispatch(setAcademicYear(event.target.value))
              }
            >
              <option>2025-2026</option>
              <option>2026-2027</option>
              <option>2027-2028</option>
              <option>2028-2029</option>
            </select>
          </label>
        </div>
      </section>

      <section className="panel settings-panel">
        <div className="settings-heading">
          <h3>Attendance Configuration</h3>
          <p>Set the minimum attendance percentage required.</p>
        </div>

        <div className="threshold-setting">
          <div>
            <strong>Minimum Attendance Threshold</strong>
            <p>Students below this percentage will be flagged.</p>
          </div>

          <div className="threshold-value">
            {settings.attendanceThreshold}%
          </div>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={settings.attendanceThreshold}
          onChange={(event) =>
            dispatch(setAttendanceThreshold(event.target.value))
          }
          className="threshold-slider"
        />

        <div className="range-labels">
          <span>0%</span>
          <span>50%</span>
          <span>100%</span>
        </div>
      </section>

      <section className="panel settings-panel">
        <div className="settings-heading">
          <h3>Notifications</h3>
          <p>Manage application notification preferences.</p>
        </div>

        <div className="notification-setting">
          <div>
            <strong>Enable Notifications</strong>
            <p>Allow attendance-related notifications.</p>
          </div>

          <button
            className={`toggle-switch ${
              settings.notifications ? "toggle-active" : ""
            }`}
            onClick={() => dispatch(toggleNotifications())}
            aria-label="Toggle notifications"
          >
            <span />
          </button>
        </div>
      </section>
    </div>
  );
}

export default Settings;